// Catálogo da loja direta — SOMENTE livros com PDF confirmado no cofre
// (inventário do Vercel Blob de 2026-12-21). Preço em reais (BRL).
// `arquivo` é o nome do PDF dentro de livros/ no Blob privado.
const LIVROS = {
  "anestesiados": { titulo: "Anestesiados", preco: 29.90, arquivo: "anestesiados.pdf" },
  "dinheiro-digital-offline": { titulo: "Dinheiro digital Off-line", preco: 29.90, arquivo: "dinheiro-digital-offline.pdf" },
  "off-line": { titulo: "OFF-LINE", preco: 29.90, arquivo: "off-line.pdf" },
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
  "ponto-nemo-2-parte-1": { titulo: "Ponto Nemo II — Parte 1", preco: 29.90, arquivo: "ponto-nemo-2-parte-1.pdf" },
  "ponto-nemo-2-parte-2": { titulo: "Ponto Nemo II — Parte 2", preco: 29.90, arquivo: "ponto-nemo-2-parte-2.pdf" },
  "ponto-nemo-3-parte-1": { titulo: "Ponto Nemo III — Parte 1", preco: 29.90, arquivo: "ponto-nemo-3-parte-1.pdf" },
  "ponto-nemo-3-parte-2": { titulo: "Ponto Nemo III — Parte 2", preco: 29.90, arquivo: "ponto-nemo-3-parte-2.pdf" },
};

function buscarLivro(slug) {
  return LIVROS[slug] || null;
}

module.exports = { LIVROS, buscarLivro };
