// lib/assinatura.js
// Gera e valida os tokens dos links de download.
// O link de download NÃO é um endereço fixo do arquivo: é um token assinado
// (HMAC-SHA256) que carrega o slug do livro, o e-mail do comprador e o prazo
// de validade. Sem o segredo (DOWNLOAD_LINK_SECRET), ninguém consegue forjar
// um link; quando o prazo passa, o link para de funcionar sozinho.

const crypto = require("crypto");

const SEGREDO = () => process.env.DOWNLOAD_LINK_SECRET;

// Converte objeto -> texto seguro para URL (base64url)
function codificar(obj) {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64url");
}

function assinar(texto) {
  return crypto.createHmac("sha256", SEGREDO()).update(texto).digest("base64url");
}

// Cria o token de download.
// slugLivro: ex. "anestesiados" | emailComprador | validadeHoras: ex. 48
function gerarTokenDownload({ slugLivro, emailComprador, validadeHoras = 48 }) {
  if (!SEGREDO()) throw new Error("DOWNLOAD_LINK_SECRET não configurado");
  const agora = Math.floor(Date.now() / 1000);
  const conteudo = codificar({
    livro: slugLivro,
    email: emailComprador,
    exp: agora + validadeHoras * 3600, // expira em X horas
  });
  return `${conteudo}.${assinar(conteudo)}`;
}

// Valida o token: confere assinatura (tempo constante) e prazo.
// Retorna { livro, email } se válido; null se inválido ou expirado.
function validarTokenDownload(token) {
  if (!SEGREDO() || !token || !token.includes(".")) return null;
  const [conteudo, assinatura] = token.split(".");
  const esperado = assinar(conteudo);
  const a = Buffer.from(assinatura);
  const b = Buffer.from(esperado);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  let dados;
  try {
    dados = JSON.parse(Buffer.from(conteudo, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (!dados.livro || !dados.exp || dados.exp < Math.floor(Date.now() / 1000)) return null;
  return { livro: dados.livro, email: dados.email };
}

module.exports = { gerarTokenDownload, validarTokenDownload };
