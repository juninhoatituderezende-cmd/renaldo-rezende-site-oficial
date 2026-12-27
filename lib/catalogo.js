// Catálogo da loja direta — SOMENTE livros com PDF confirmado no cofre
// (inventário do Vercel Blob de 2026-12-21). Preço em reais (BRL).
// `arquivo` é o nome do PDF dentro de livros/ no Blob privado.
const LIVROS = {
  "anestesiados": { titulo: "Anestesiados", preco: 29.90, arquivo: "anestesiados.pdf" },
  "dinheiro-digital-offline": { titulo: "Dinheiro digital Off-line", preco: 29.90, arquivo: "dinheiro-digital-offline.pdf" },
  "off-line": { titulo: "OFF-LINE", preco: 29.90, arquivo: "off-line.pdf" },
  "bug-cerebral": { titulo: "Bug Cerebral", preco: 29.90, arquivo: "bug-cerebral.pdf" },
  "legado-de-tesla-1": { titulo: "Legado de Tesla — Volume 1", preco: 29.90, arquivo: "legado-de-tesla-1.pdf" },
  "legado-de-tesla-2": { titulo: "Legado de Tesla — Volume 2", preco: 29.90, arquivo: "legado-de-tesla-2.pdf" },
  "legado-de-tesla-3": { titulo: "Legado de Tesla — Volume 3", preco: 29.90, arquivo: "legado-de-tesla-3.pdf" },
  "onde-tem-fumaca-1": { titulo: "Onde Tem Fumaça Tem Fogo — Volume 1", preco: 29.90, arquivo: "onde-tem-fumaca-1.pdf" },
  "onde-tem-fumaca-2": { titulo: "Onde Tem Fumaça Tem Fogo — Volume 2", preco: 29.90, arquivo: "onde-tem-fumaca-2.pdf" },
  "onde-tem-fumaca-3": { titulo: "Onde Tem Fumaça Tem Fogo — Volume 3", preco: 29.90, arquivo: "onde-tem-fumaca-3.pdf" },
  "onde-tem-fumaca-4": { titulo: "Onde Tem Fumaça Tem Fogo — Volume 4", preco: 29.90, arquivo: "onde-tem-fumaca-4.pdf" },
  "onde-tem-fumaca-5": { titulo: "Onde Tem Fumaça Tem Fogo — Volume 5", preco: 29.90, arquivo: "onde-tem-fumaca-5.pdf" },
  "o-ultimo-sinal-1": { titulo: "O Último Sinal — Volume 1", preco: 29.90, arquivo: "o-ultimo-sinal-1.pdf" },
  "o-ultimo-sinal-2": { titulo: "O Último Sinal — Volume 2", preco: 29.90, arquivo: "o-ultimo-sinal-2.pdf" },
  "criancas-do-veu-1": { titulo: "Crianças do Véu — Volume 1", preco: 29.90, arquivo: "criancas-do-veu-1.pdf" },
  "criancas-do-veu-2": { titulo: "Crianças do Véu — Volume 2", preco: 29.90, arquivo: "criancas-do-veu-2.pdf" },
  "children-of-the-veil-1": { titulo: "Children of the Veil — Volume 1", preco: 29.90, arquivo: "children-of-the-veil-1.pdf" },
  "children-of-the-veil-2": { titulo: "Children of the Veil — Volume 2", preco: 29.90, arquivo: "children-of-the-veil-2.pdf" },
  "mentes-brilhantes-1": { titulo: "Mentes Brilhantes — Volume 1", preco: 29.90, arquivo: "mentes-brilhantes-1.pdf" },
  "mentes-brilhantes-2": { titulo: "Mentes Brilhantes — Volume 2", preco: 29.90, arquivo: "mentes-brilhantes-2.pdf" },
  "ponto-nemo-1": { titulo: "Ponto Nemo — Volume 1", preco: 29.90, arquivo: "ponto-nemo-1.pdf" },
  "ponto-nemo-2-parte-1": { titulo: "Ponto Nemo II — Parte 1", preco: 29.90, arquivo: "ponto-nemo-2-parte-1.pdf" },
  "ponto-nemo-2-parte-2": { titulo: "Ponto Nemo II — Parte 2", preco: 29.90, arquivo: "ponto-nemo-2-parte-2.pdf" },
  "ponto-nemo-3-parte-1": { titulo: "Ponto Nemo III — Parte 1", preco: 29.90, arquivo: "ponto-nemo-3-parte-1.pdf" },
  "ponto-nemo-3-parte-2": { titulo: "Ponto Nemo III — Parte 2", preco: 29.90, arquivo: "ponto-nemo-3-parte-2.pdf" },
  "ponto-nemo-3-parte-3": { titulo: "Ponto Nemo III — Parte 3: A Quebra do Ciclo", preco: 29.90, arquivo: "ponto-nemo-3-parte-3.pdf" },
  "anomalia-quantica": { titulo: "Anomalia Quântica", preco: 29.90, arquivo: "anomalia-quantica.pdf" },
  "job": { titulo: "JOB", preco: 29.90, arquivo: "job.pdf" },
  "popol-vuh": { titulo: "Popol Vuh", preco: 29.90, arquivo: "popol-vuh.pdf" },
  "os-guardioes-1": { titulo: "Os Guardiões — Volume 1", preco: 29.90, arquivo: "os-guardioes-1.pdf" },
  "os-guardioes-2": { titulo: "Os Guardiões — Volume 2: A Oitava Nota", preco: 29.90, arquivo: "os-guardioes-2.pdf" },
  "o-codigo-silenciado-1": { titulo: "O Código Silenciado — Volume 1 — O Relato", preco: 29.90, arquivo: "o-codigo-silenciado-vol1-o-relato.pdf" },
  "o-codigo-silenciado-2": { titulo: "O Código Silenciado — Volume 2 — O Diálogo", preco: 29.90, arquivo: "o-codigo-silenciado-vol2-o-dialogo.pdf" },
  "a-seita-do-silencio": { titulo: "A Seita do Silêncio", preco: 29.90, arquivo: "a-seita-do-silencio.pdf" },
  "o-teste-do-amor": { titulo: "O Teste do Amor", preco: 29.90, arquivo: "o-teste-do-amor.pdf" },
  "os-arquitetos-da-mentira": { titulo: "Os Arquitetos da Mentira", preco: 29.90, arquivo: "os-arquitetos-da-mentira.pdf" },
  "setimo-portal": { titulo: "Sétimo Portal", preco: 29.90, arquivo: "setimo-portal.pdf" },
  "nono-portal": { titulo: "Nono Portal", preco: 29.90, arquivo: "nono-portal.pdf" },
  "o-circulo-do-poder": { titulo: "O Círculo do Poder", preco: 29.90, arquivo: "o-circulo-do-poder.pdf" },
  "o-trofeu-do-serafim": { titulo: "O Troféu do Serafim", preco: 29.90, arquivo: "o-trofeu-do-serafim.pdf" },
  "o-filho-de-vidro": { titulo: "O Filho de Vidro", preco: 29.90, arquivo: "o-filho-de-vidro.pdf" },
  "o-olho-fechado": { titulo: "O Olho Fechado", preco: 29.90, arquivo: "o-olho-fechado.pdf" },
  "13-signo": { titulo: "13 Signo", preco: 29.90, arquivo: "13-signo.pdf" },
  "a-ordem-submersa": { titulo: "A Ordem Submersa", preco: 29.90, arquivo: "a-ordem-submersa.pdf" },
  "a-ultima-pagina": { titulo: "A Última Página", preco: 29.90, arquivo: "a-ultima-pagina.pdf" },
  "eter": { titulo: "Éter", preco: 29.90, arquivo: "eter.pdf" },
  "etherion": { titulo: "Etherion", preco: 29.90, arquivo: "etherion.pdf" },
  "o-codigo-invisivel": { titulo: "O Código Invisível", preco: 29.90, arquivo: "o-codigo-invisivel.pdf" },
  "oitavo-dominio": { titulo: "Oitavo Domínio", preco: 29.90, arquivo: "oitavo-dominio.pdf" },
  "o-guardiao-do-portal": { titulo: "O Guardião do Portal", preco: 29.90, arquivo: "o-guardiao-do-portal.pdf" },
  "taro-dos-murius": { titulo: "Tarô dos Murius", preco: 29.90, arquivo: "taro-dos-murius.pdf" },
  "voynich-43": { titulo: "Voynich 43", preco: 29.90, arquivo: "voynich-43.pdf" },
  "yhwh": { titulo: "YHWH", preco: 29.90, arquivo: "yhwh.pdf" },
  "o-humano-do-futuro": { titulo: "O Humano do Futuro", preco: 29.90, arquivo: "o-humano-do-futuro.pdf" },
};

function buscarLivro(slug) {
  return LIVROS[slug] || null;
}

// PACOTES DE SÉRIES (aprovados pelo Renaldo em 2026-12-21) — venda SOMENTE
// na loja direta (no site); na Hotmart os volumes seguem avulsos.
// `itens` são slugs de LIVROS acima: um pacote só pode conter livros que
// já estão no catálogo (ou seja, com PDF confirmado no cofre).
// Preço do pacote é fechado (não é a soma dos avulsos — tem desconto).
const PACOTES = {
  "pacote-mentes-brilhantes": {
    titulo: "Mentes Brilhantes — Série Completa (Volumes 1 e 2)",
    preco: 49.90,
    itens: ["mentes-brilhantes-1", "mentes-brilhantes-2"],
  },
  "pacote-o-ultimo-sinal": {
    titulo: "O Último Sinal — Série Completa (Volumes 1 e 2)",
    preco: 49.90,
    itens: ["o-ultimo-sinal-1", "o-ultimo-sinal-2"],
  },
  "pacote-criancas-do-veu": {
    titulo: "Crianças do Véu — Série Completa (Volumes 1 e 2)",
    preco: 49.90,
    itens: ["criancas-do-veu-1", "criancas-do-veu-2"],
  },
  "pacote-children-of-the-veil": {
    titulo: "Children of the Veil — Complete Series (Volumes 1 & 2)",
    preco: 49.90,
    itens: ["children-of-the-veil-1", "children-of-the-veil-2"],
  },
  "pacote-legado-de-tesla": {
    titulo: "Legado de Tesla — Trilogia Completa",
    preco: 69.90,
    itens: ["legado-de-tesla-1", "legado-de-tesla-2", "legado-de-tesla-3"],
  },
  "pacote-onde-tem-fumaca": {
    titulo: "Onde Tem Fumaça Tem Fogo — Série Completa (Volumes 1 a 5)",
    preco: 119.90,
    itens: [
      "onde-tem-fumaca-1",
      "onde-tem-fumaca-2",
      "onde-tem-fumaca-3",
      "onde-tem-fumaca-4",
      "onde-tem-fumaca-5",
    ],
  },
  "pacote-o-codigo-silenciado": {
    titulo: "O Código Silenciado — Série Completa (Volumes 1 e 2)",
    preco: 49.90,
    itens: ["o-codigo-silenciado-1", "o-codigo-silenciado-2"],
  },
  "pacote-os-guardioes": {
    titulo: "Os Guardiões — Coleção Completa (2 volumes)",
    preco: 49.90,
    itens: ["os-guardioes-1", "os-guardioes-2"],
  },
  "pacote-ponto-nemo": {
    titulo: "Saga Ponto Nemo — Coleção Completa (6 volumes)",
    preco: 139.90,
    itens: [
      "ponto-nemo-1",
      "ponto-nemo-2-parte-1",
      "ponto-nemo-2-parte-2",
      "ponto-nemo-3-parte-1",
      "ponto-nemo-3-parte-2",
      "ponto-nemo-3-parte-3",
    ],
  },
};

function buscarPacote(slug) {
  return PACOTES[slug] || null;
}

// Resolve um slug de venda (livro avulso OU pacote) para um formato único:
//   livro:  { tipo: "livro",  slug, titulo, preco, arquivo }
//   pacote: { tipo: "pacote", slug, titulo, preco,
//             itens: [{ slug, titulo, arquivo }, ...] }  (já resolvidos)
// Retorna null se o slug não existir ou se um item do pacote sumir do
// catálogo (proteção: pacote quebrado não é vendido nem entregue).
function buscarProduto(slug) {
  const livro = buscarLivro(slug);
  if (livro) {
    return { tipo: "livro", slug, titulo: livro.titulo, preco: livro.preco, arquivo: livro.arquivo };
  }
  const pacote = buscarPacote(slug);
  if (!pacote) return null;
  const itens = [];
  for (const slugItem of pacote.itens) {
    const item = buscarLivro(slugItem);
    if (!item) return null;
    itens.push({ slug: slugItem, titulo: item.titulo, arquivo: item.arquivo });
  }
  return { tipo: "pacote", slug, titulo: pacote.titulo, preco: pacote.preco, itens };
}

module.exports = { LIVROS, PACOTES, buscarLivro, buscarPacote, buscarProduto };
