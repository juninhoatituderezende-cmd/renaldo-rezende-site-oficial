// lib/pedidos.js
// Controle de idempotência: o Asaas pode enviar o MESMO evento de pagamento
// mais de uma vez. Sem este controle, o comprador receberia o e-mail de
// entrega duplicado.
//
// Implementação simples usando Vercel KV (REST), ativada apenas se as
// variáveis KV_REST_API_URL e KV_REST_API_TOKEN existirem.
// Sem KV configurado, a função apenas registra um aviso no log e deixa
// passar — aceitável no piloto, mas o KV deve ser ligado antes de divulgar.
//
// Troca futura possível: qualquer banco chave-valor serve; a interface
// (jaEntregou/marcarEntregue) não muda.

async function kv(caminho, corpo) {
  const resp = await fetch(`${process.env.KV_REST_API_URL}${caminho}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
    },
    body: JSON.stringify(corpo),
  });
  if (!resp.ok) throw new Error(`KV respondeu HTTP ${resp.status}`);
  return resp.json();
}

const kvLigado = () => Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

async function jaEntregou(idPagamento) {
  if (!kvLigado()) {
    console.warn("[pedidos] KV não configurado — sem controle de duplicidade.");
    return false;
  }
  const r = await kv("/get/" + encodeURIComponent(`entrega:${idPagamento}`), undefined);
  return Boolean(r && r.result);
}

async function marcarEntregue(idPagamento) {
  if (!kvLigado()) return;
  // Guarda por 90 dias (suficiente para cobrir reenvios do webhook).
  await kv("/set/" + encodeURIComponent(`entrega:${idPagamento}`), ["1", "EX", 90 * 24 * 3600]);
}

module.exports = { jaEntregou, marcarEntregue };
