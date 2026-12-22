// api/download.js  ->  GET /api/download?token=...
// Serve o PDF SOMENTE para quem tem um token válido e dentro do prazo.
// Os PDFs ficam num armazenamento PRIVADO (Vercel Blob, acesso "private")
// — não existe URL pública direta para nenhum livro. Quem recebe o arquivo
// é esta função, depois de conferir a assinatura do token.
//
// Caminho do arquivo no Blob: livros/<arquivo do catálogo>
// Ex.: livros/anestesiados.pdf  (upload único, feito fora do site —
// ver plano-loja-direta.md, passo de implantação nº 4).
//
// Correção de 2026-12-21: a versão do @vercel/blob instalada NÃO exporta
// a função get() (erro em produção: "TypeError: get is not a function").
// A busca agora usa head() — presente desde as primeiras versões do SDK —
// para localizar o arquivo e baixa o conteúdo da URL privada com o token
// do cofre no cabeçalho Authorization.

const { validarTokenDownload } = require("../lib/assinatura");
const { buscarLivro } = require("../lib/catalogo");

module.exports = async (req, res) => {
  const dados = validarTokenDownload(req.query.token);
  if (!dados) {
    return res
      .status(403)
      .send("Link inválido ou expirado. Responda ao e-mail da compra que enviamos um novo link.");
  }

  const livro = buscarLivro(dados.livro);
  if (!livro) return res.status(404).send("Livro não encontrado.");

  // 1) Localiza o arquivo no cofre privado.
  let info;
  try {
    const { head } = require("@vercel/blob");
    info = await head(`livros/${livro.arquivo}`);
  } catch (e) {
    console.error("[download] head falhou:", e);
    return res.status(404).send("Arquivo não encontrado.");
  }
  if (!info || !info.url) return res.status(404).send("Arquivo não encontrado.");

  // 2) Baixa o conteúdo da URL privada com o token do cofre e transmite.
  try {
    const resp = await fetch(info.url, {
      headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
    });
    if (!resp.ok || !resp.body) {
      console.error("[download] fetch do blob respondeu", resp.status);
      return res.status(500).send("Erro ao baixar o arquivo. Tente de novo em instantes.");
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${livro.titulo.replace(/[^\w\- ]/g, "")}.pdf"`
    );
    const leitor = resp.body.getReader();
    for (;;) {
      const { done, value } = await leitor.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    return res.end();
  } catch (e) {
    console.error("[download]", e);
    return res.status(500).send("Erro ao baixar o arquivo. Tente de novo em instantes.");
  }
};
