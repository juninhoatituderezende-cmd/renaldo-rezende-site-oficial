// lib/email.js
// Envio do e-mail de entrega via Resend (API REST, sem SDK — só fetch).
//
// Por que Resend (resumo; justificativa completa no plano-loja-direta.md):
// plano gratuito de 3.000 e-mails/mês (100/dia) sobra para o volume atual;
// integração é uma única chamada HTTP; foi feito para e-mails transacionais
// (entrega de compra) e funciona muito bem com funções da Vercel.
// Alternativas descartadas: SMTP de Gmail pessoal (limite baixo, cai em spam,
// senha exposta) e Amazon SES (mais barato por volume, mas cadastro e
// configuração bem mais pesados para começar).
//
// Variáveis: RESEND_API_KEY, EMAIL_REMETENTE (ex.: "Renaldo Rezende <livros@SEU-DOMINIO>"),
// SITE_URL (ex.: https://renaldo-rezende-site-oficial.vercel.app)

async function enviarEmailEntrega({ para, livro, urlDownload, validadeHoras = 48 }) {
  const remetente = process.env.EMAIL_REMETENTE;
  const capaUrl = `${process.env.SITE_URL}/capas/${livro.slug}.webp`; // mesma capa exibida no site
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a">
    <h1 style="font-size:22px">Seu livro chegou! 📚</h1>
    <p>Obrigado pela compra. Aqui está o seu eBook:</p>
    <p style="text-align:center">
      <img src="${capaUrl}" alt="Capa de ${livro.titulo}" style="max-width:220px;border-radius:6px" />
    </p>
    <h2 style="text-align:center;font-size:20px">${livro.titulo}</h2>
    <p style="text-align:center">
      <a href="${urlDownload}" style="display:inline-block;background:#b8860b;color:#fff;
         padding:14px 28px;border-radius:6px;text-decoration:none;font-weight:bold">
         Baixar o livro (PDF)
      </a>
    </p>
    <p style="font-size:14px;color:#555">
      Este link é pessoal e fica válido por ${validadeHoras} horas.
      Se ele expirar, responda a este e-mail que enviamos um novo.
    </p>
    <p style="font-size:14px;color:#555">Boa leitura!<br/>Renaldo Rezende</p>
  </div>`;

  const resp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: remetente,
      to: [para],
      subject: `Seu eBook "${livro.titulo}" — link para baixar`,
      html,
    }),
  });
  if (!resp.ok) {
    const detalhe = await resp.text().catch(() => "");
    throw new Error(`Resend respondeu HTTP ${resp.status}: ${detalhe.slice(0, 200)}`);
  }
  return resp.json();
}

module.exports = { enviarEmailEntrega };
