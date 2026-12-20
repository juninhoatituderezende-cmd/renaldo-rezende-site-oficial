// lib/asaas.js
// Cliente mínimo da API do Asaas (v3), usando só fetch nativo do Node 18+.
// A chave fica na variável de ambiente ASAAS_API_KEY (nunca no código).
// Ambiente: produção https://api.asaas.com/v3
//           sandbox  https://sandbox.asaas.com/api/v3  (ASAAS_AMBIENTE=sandbox)

function baseUrl() {
  return process.env.ASAAS_AMBIENTE === "sandbox"
    ? "https://sandbox.asaas.com/api/v3"
    : "https://api.asaas.com/v3";
}

async function chamarAsaas(caminho, opcoes = {}) {
  const resp = await fetch(`${baseUrl()}${caminho}`, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      access_token: process.env.ASAAS_API_KEY, // cabeçalho exigido pelo Asaas
      ...(opcoes.headers || {}),
    },
  });
  const corpo = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = corpo?.errors?.[0]?.description || `Asaas respondeu HTTP ${resp.status}`;
    throw new Error(msg);
  }
  return corpo;
}

// Cria (ou reaproveita) um cliente pelo e-mail.
// O Asaas exige um "customer" para emitir a cobrança.
async function obterOuCriarCliente({ nome, email }) {
  const busca = await chamarAsaas(`/customers?email=${encodeURIComponent(email)}`);
  if (busca.data && busca.data.length > 0) return busca.data[0];
  return chamarAsaas("/customers", {
    method: "POST",
    body: JSON.stringify({ name: nome || "Leitor", email, notificationDisabled: true }),
  });
}

// Cria a cobrança de um livro.
// billingType "UNDEFINED" = o comprador escolhe Pix ou cartão na página do Asaas.
// externalReference carrega o slug do livro — é assim que o webhook sabe
// qual livro entregar. Também gravamos o e-mail do comprador no campo
// description e no customer, para o webhook montar a entrega.
async function criarCobrancaLivro({ cliente, livro, emailComprador }) {
  const vencimento = new Date(Date.now() + 3 * 24 * 3600 * 1000) // 3 dias para pagar
    .toISOString()
    .slice(0, 10);
  return chamarAsaas("/payments", {
    method: "POST",
    body: JSON.stringify({
      customer: cliente.id,
      billingType: "UNDEFINED", // Pix + cartão de crédito na mesma cobrança
      value: livro.preco,
      dueDate: vencimento,
      description: `eBook "${livro.titulo}" — Renaldo Rezende (comprador: ${emailComprador})`,
      externalReference: livro.slug, // <-- slug do livro; o webhook usa isto
    }),
  });
}

module.exports = { obterOuCriarCliente, criarCobrancaLivro };
