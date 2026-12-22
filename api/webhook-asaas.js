// api/webhook-asaas.js  ->  POST /api/webhook-asaas
// É aqui que a entrega acontece. O Asaas avisa neste endereço quando um
// pagamento é confirmado/recebido. Fluxo:
//   1) valida o token do webhook (cabeçalho "asaas-access-token");
//   2) confirma que é evento de pagamento aprovado (PAYMENT_CONFIRMED para
//      cartão, PAYMENT_RECEIVED para Pix/boleto com valor disponível);
//   3) identifica o produto pelo externalReference da cobrança — pode ser
//      um livro avulso OU um pacote de série (slug "pacote-...");
//   4) busca o e-mail do comprador no cadastro do cliente Asaas;
//   5) gera o(s) link(s) de download assinado(s) (48h) e envia o e-mail de
//      entrega — avulso: 1 link no e-mail atual; pacote: UM link por livro,
//      todos num ÚNICO e-mail de coleção;
//   6) responde 200 rápido — o Asaas pausa a fila se o endpoint falhar
//      15 vezes seguidas, então nunca responder erro à toa.

const crypto = require("crypto");
const { buscarProduto } = require("../lib/catalogo");
const { gerarTokenDownload } = require("../lib/assinatura");
const { enviarEmailEntrega, enviarEmailEntregaPacote } = require("../lib/email");
const { jaEntregou, marcarEntregue } = require("../lib/pedidos");

const EVENTOS_DE_PAGAMENTO = ["PAYMENT_CONFIRMED", "PAYMENT_RECEIVED"];

function tokenValido(recebido) {
  const esperado = process.env.ASAAS_WEBHOOK_TOKEN || "";
  if (!recebido || !esperado) return false;
  const a = Buffer.from(recebido);
  const b = Buffer.from(esperado);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function emailDoCliente(idCliente) {
  const resp = await fetch(
    `${process.env.ASAAS_AMBIENTE === "sandbox" ? "https://sandbox.asaas.com/api/v3" : "https://api.asaas.com/v3"}/customers/${idCliente}`,
    { headers: { access_token: process.env.ASAAS_API_KEY } }
  );
  if (!resp.ok) throw new Error(`Asaas (cliente) respondeu HTTP ${resp.status}`);
  const cliente = await resp.json();
  return cliente.email;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();

  // 1) Autenticação do webhook — token definido na criação do webhook no
  //    Asaas (32 a 255 caracteres) e repetido aqui em ASAAS_WEBHOOK_TOKEN.
  if (!tokenValido(req.headers["asaas-access-token"])) {
    return res.status(401).json({ erro: "Token inválido" });
  }

  const { event, payment } = req.body || {};

  // Eventos que não são pagamento confirmado: só confirma o recebimento.
  if (!EVENTOS_DE_PAGAMENTO.includes(event) || !payment) {
    return res.status(200).json({ recebido: true });
  }

  try {
    // 3) Qual produto? O slug viajou no externalReference desde a cobrança.
    //    buscarProduto resolve livro avulso e pacote de série.
    const slug = payment.externalReference;
    const produto = buscarProduto(slug);
    if (!produto) {
      console.error("[webhook] externalReference desconhecido:", slug);
      return res.status(200).json({ recebido: true, ignorado: "livro desconhecido" });
    }

    // Idempotência: o Asaas pode reenviar o mesmo evento.
    if (await jaEntregou(payment.id)) {
      return res.status(200).json({ recebido: true, duplicado: true });
    }

    // 4) E-mail do comprador.
    const email = await emailDoCliente(payment.customer);
    if (!email) throw new Error("Cliente sem e-mail no Asaas: " + payment.customer);

    // 5) Link(s) assinado(s) (48h) + e-mail de entrega.
    if (produto.tipo === "pacote") {
      // Pacote: um token por item (o token carrega o slug do LIVRO, que é
      // o que api/download.js sabe servir) e um único e-mail de coleção.
      const entregas = produto.itens.map((item) => {
        const token = gerarTokenDownload({ slugLivro: item.slug, emailComprador: email, validadeHoras: 48 });
        return { titulo: item.titulo, urlDownload: `${process.env.SITE_URL}/api/download?token=${token}` };
      });
      await enviarEmailEntregaPacote({
        para: email,
        pacote: { titulo: produto.titulo, slug },
        entregas,
        validadeHoras: 48,
      });
      await marcarEntregue(payment.id);
      console.log(
        `[webhook] Entrega de pacote enviada: pacote=${slug} itens=${entregas.length} para=${email} pagamento=${payment.id}`
      );
      return res.status(200).json({ recebido: true, entregue: true });
    }

    // Livro avulso: comportamento original, inalterado.
    const token = gerarTokenDownload({ slugLivro: slug, emailComprador: email, validadeHoras: 48 });
    const urlDownload = `${process.env.SITE_URL}/api/download?token=${token}`;
    await enviarEmailEntrega({ para: email, livro: { titulo: produto.titulo, slug }, urlDownload, validadeHoras: 48 });

    await marcarEntregue(payment.id);
    console.log(`[webhook] Entrega enviada: livro=${slug} para=${email} pagamento=${payment.id}`);
    return res.status(200).json({ recebido: true, entregue: true });
  } catch (e) {
    // Erro de verdade (e-mail falhou etc.): responder 500 faz o Asaas
    // tentar de novo depois — é o comportamento que queremos aqui.
    console.error("[webhook]", e);
    return res.status(500).json({ erro: "Falha ao processar a entrega" });
  }
};
