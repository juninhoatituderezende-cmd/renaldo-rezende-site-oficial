// Catálogo da loja direta — gerado a partir de inventario-livros.json.
// Contém SOMENTE os livros liberados para venda direta (status a_venda).
// Preço em reais (BRL). `arquivo` é o nome do PDF no armazenamento privado (Vercel Blob).
const LIVROS = {
  "13-signo": { titulo: "13 SIGNO", preco: 29.90, arquivo: "13-signo.pdf" },
  "a-ordem-submersa": { titulo: "A ORDEM SUBMERSA", preco: 29.90, arquivo: "a-ordem-submersa.pdf" },
  "a-seita-do-silencio": { titulo: "A Seita do Silêncio – O Manual Oculto do Poder Invisível", preco: 29.90, arquivo: "a-seita-do-silencio.pdf" },
  "a-ultima-pagina": { titulo: "A ÚLTIMA PÁGINA", preco: 29.90, arquivo: "a-ultima-pagina.pdf" },
  "anestesiados": { titulo: "Anestesiados", preco: 29.90, arquivo: "anestesiados.pdf" },
  "anomalia-quantica": { titulo: "Anomalia Quântica", preco: 29.90, arquivo: "anomalia-quantica.pdf" },
  "bug-cerebral": { titulo: "Bug Cerebral", preco: 29.90, arquivo: "bug-cerebral.pdf" },
  "dinheiro-digital-offline": { titulo: "Dinheiro digital Off-line", preco: 29.90, arquivo: "dinheiro-digital-offline.pdf" },
  "eter": { titulo: "ÉTER", preco: 29.90, arquivo: "eter.pdf" },
  "etherion": { titulo: "ETHERION", preco: 29.90, arquivo: "etherion.pdf" },
  "job": { titulo: "JOB", preco: 29.90, arquivo: "job.pdf" },
  "legado-de-tesla": { titulo: "LEGADO DE TESLA", preco: 29.90, arquivo: "legado-de-tesla.pdf" },
  "mentes-brilhantes": { titulo: "MENTES BRILHANTES", preco: 29.90, arquivo: "mentes-brilhantes.pdf" },
  "nono-portal": { titulo: "NONO PORTAL", preco: 29.90, arquivo: "nono-portal.pdf" },
  "o-circulo-do-poder": { titulo: "O CÍRCULO DO PODER", preco: 29.90, arquivo: "o-circulo-do-poder.pdf" },
  "o-codigo-invisivel": { titulo: "O código invisível", preco: 29.90, arquivo: "o-codigo-invisivel.pdf" },
  "o-codigo-silenciado": { titulo: "O Código Silenciado", preco: 29.90, arquivo: "o-codigo-silenciado.pdf" },
  "o-filho-de-vidro": { titulo: "O FILHO DE VIDRO", preco: 29.90, arquivo: "o-filho-de-vidro.pdf" },
  "o-humano-do-futuro": { titulo: "O HUMANO DO FUTURO", preco: 29.90, arquivo: "o-humano-do-futuro.pdf" },
  "o-olho-fechado": { titulo: "O Olho Fechado", preco: 29.90, arquivo: "o-olho-fechado.pdf" },
  "o-teste-do-amor": { titulo: "O TESTE DO AMOR", preco: 29.90, arquivo: "o-teste-do-amor.pdf" },
  "o-trofeu-do-serafim": { titulo: "O TROFÉU DO SERAFIM", preco: 29.90, arquivo: "o-trofeu-do-serafim.pdf" },
  "o-ultimo-sinal": { titulo: "O Último Sinal", preco: 29.90, arquivo: "o-ultimo-sinal.pdf" },
  "off-line": { titulo: "OFF-LINE", preco: 29.90, arquivo: "off-line.pdf" },
  "oitavo-dominio": { titulo: "Oitavo Domínio", preco: 29.90, arquivo: "oitavo-dominio.pdf" },
  "onde-tem-fumaca-tem-fogo": { titulo: "ONDE TEM FUMAÇA TEM FOGO", preco: 29.90, arquivo: "onde-tem-fumaca-tem-fogo.pdf" },
  "os-arquitetos-da-mentira": { titulo: "OS ARQUITETOS DA MENTIRA", preco: 29.90, arquivo: "os-arquitetos-da-mentira.pdf" },
  "os-guardioes": { titulo: "OS GUARDIÕES", preco: 29.90, arquivo: "os-guardioes.pdf" },
  "os-guardioes-do-portal": { titulo: "Os guardiões do portal", preco: 29.90, arquivo: "os-guardioes-do-portal.pdf" },
  "os-invisiveis": { titulo: "Os Invisíveis", preco: 14.90, arquivo: "os-invisiveis.pdf" },
  "ponto-nemo-1": { titulo: "PONTO NEMO", preco: 29.90, arquivo: "ponto-nemo-1.pdf" },
  "ponto-nemo-2": { titulo: "O Ponto Nemo II — Os Arquivos da Ilha", preco: 29.90, arquivo: "ponto-nemo-2.pdf" },
  "ponto-nemo-3": { titulo: "Ponto Nemo III — Reequilíbrio", preco: 29.90, arquivo: "ponto-nemo-3.pdf" },
  "popol-vuh": { titulo: "POPOL VUH", preco: 29.90, arquivo: "popol-vuh.pdf" },
  "setimo-portal": { titulo: "SÉTIMO PORTAL", preco: 29.90, arquivo: "setimo-portal.pdf" },
  "taro-dos-murius": { titulo: "TARÔ DOS MURIUS", preco: 29.90, arquivo: "taro-dos-murius.pdf" },
  "voynich-43": { titulo: "VOYNICH 43", preco: 29.90, arquivo: "voynich-43.pdf" },
  "yhwh": { titulo: "YHWH", preco: 29.90, arquivo: "yhwh.pdf" },
};

function buscarLivro(slug) {
  return LIVROS[slug] || null;
}

module.exports = { LIVROS, buscarLivro };
