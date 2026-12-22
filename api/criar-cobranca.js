// api/criar-cobranca.js  ->  POST /api/criar-cobranca
// Recebe { livro: "anestesiados", nome: "...", email: "..." } do site,
// cria a cobrança no Asaas (Pix ou cartão, o comprador escolhe) e devolve
// a URL da página de pagamento do Asaas (invoiceUrl), para onde o site
// redireciona o comprador. O pagamento em si acontece no Asaas — nenhum
// dado de cartão passa pelo nosso site.
//
// O campo "livro" aceita tanto o slug de um livro avulso quanto o de um
// PACOTE de série (ex.: "pacote-legado-de-tesla"): a cobrança nasce com o
// preço/título do produto resolvido e externalReference = slug recebido —
// é por ele que o webhook sabe o que entregar (1 livro ou a série toda).

const { buscarProduto } = require("../lib/catalogo");
const { obterOuCriarCliente, criarCobrancaLivro } = require("../lib/asaas");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido" });
  }
  try {
    const { livro: slug, nome, email } = req.body || {};

    const produto = buscarProduto(slug);
    if (!produto) {
      return res.status(404).json({ erro: "Livro não encontrado ou não está à venda na loja direta." });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ erro: "Informe um e-mail válido — é nele que o livro será entregue." });
    }

    const cliente = await obterOuCriarCliente({ nome, email });
    const cobranca = await criarCobrancaLivro({
      cliente,
      livro: { titulo: produto.titulo, preco: produto.preco, slug },
      emailComprador: email,
    });

    // invoiceUrl = página segura do Asaas com Pix (QR/copia e cola) e cartão.
    return res.status(200).json({
      urlPagamento: cobranca.invoiceUrl,
      idCobranca: cobranca.id,
    });
  } catch (e) {
    console.error("[criar-cobranca]", e);
    return res.status(500).json({ erro: "Não foi possível gerar a cobrança agora. Tente de novo em instantes." });
  }
};
