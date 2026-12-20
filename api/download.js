// api/download.js  ->  GET /api/download?token=...
// Serve o PDF SOMENTE para quem tem um token válido e dentro do prazo.
// Os PDFs ficam num armazenamento PRIVADO (Vercel Blob, acesso "private")
// — não existe URL pública direta para nenhum livro. Quem recebe o arquivo
// é esta função, depois de conferir a assinatura do token.
//
// Caminho do arquivo no Blob: livros/<arquivo do catálogo>
// Ex.: livros/anestesiados.pdf  (upload único, feito fora do site —
// ver plano-loja-direta.md, passo de implantação nº 4).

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

  try {
    // @vercel/blob lê do armazenamento privado usando BLOB_READ_WRITE_TOKEN.
    const { get } = require("@vercel/blob");
    const blob = await get(`livros/${livro.arquivo}`, { access: "private" });
    if (!blob || !blob.stream) return res.status(404).send("Arquivo não encontrado.");

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${livro.titulo.replace(/[^\w\- ]/g, "")}.pdf"`
    );
    // Transmite o arquivo sem carregar tudo na memória da função.
    const leitor = blob.stream.getReader();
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
