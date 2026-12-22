// lib/email.js
// Envio do e-mail de entrega via Gmail do próprio Renaldo
// (juninhoatituderezende@gmail.com), por SMTP com senha de app.
//
// Decisão do Renaldo em 2026-12-21: usar o Gmail dele para mandar os PDFs.
// (O Resend ficou travado na verificação e, sem domínio próprio, nem
// entregaria para compradores — só para o dono da conta.)
//
// Variáveis: GMAIL_USER (a conta), GMAIL_APP_PASSWORD (senha de app gerada
// na conta Google, NÃO é a senha normal), EMAIL_REMETENTE
// (ex.: "Renaldo Rezende <juninhoatituderezende@gmail.com>"),
// SITE_URL (só para montar links absolutos, se necessário).
//
// Sem a imagem da capa no corpo: as capas do site são embutidas na página
// (sem URL pública estável por livro), então o e-mail vai com título,
// botão de download e validade — nada de imagem quebrada para o comprador.

const nodemailer = require("nodemailer");

function criarTransporte() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

async function enviarEmailEntrega({ para, livro, urlDownload, validadeHoras = 48 }) {
  const remetente = process.env.EMAIL_REMETENTE || process.env.GMAIL_USER;
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a">
    <h1 style="font-size:22px">Seu livro chegou! 📚</h1>
    <p>Obrigado pela compra. Aqui está o seu eBook:</p>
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

  const transporter = criarTransporte();

  const info = await transporter.sendMail({
    from: remetente,
    to: para,
    subject: `Seu eBook "${livro.titulo}" — link para baixar`,
    html,
  });
  return info;
}

// E-mail de entrega de PACOTE de série: UM e-mail só, com um botão de
// download por livro do pacote. `entregas` = [{ titulo, urlDownload }, ...]
// (um link assinado por item, gerados pelo webhook — mesma validade 48h).
// Mesmo padrão visual do e-mail de livro avulso; sem imagem de capa.
async function enviarEmailEntregaPacote({ para, pacote, entregas, validadeHoras = 48 }) {
  const remetente = process.env.EMAIL_REMETENTE || process.env.GMAIL_USER;
  const blocos = entregas
    .map(
      (e) => `
    <h2 style="text-align:center;font-size:18px;margin:22px 0 8px">${e.titulo}</h2>
    <p style="text-align:center;margin:0 0 6px">
      <a href="${e.urlDownload}" style="display:inline-block;background:#b8860b;color:#fff;
         padding:14px 28px;border-radius:6px;text-decoration:none;font-weight:bold">
         Baixar o livro (PDF)
      </a>
    </p>`
    )
    .join("");
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a">
    <h1 style="font-size:22px">Sua coleção chegou! 📚</h1>
    <p>Obrigado pela compra. Aqui estão todos os livros do pacote:</p>
    <h2 style="text-align:center;font-size:20px">${pacote.titulo}</h2>
    ${blocos}
    <p style="font-size:14px;color:#555;margin-top:22px">
      Cada link é pessoal e fica válido por ${validadeHoras} horas.
      Se algum expirar, responda a este e-mail que enviamos novos links.
    </p>
    <p style="font-size:14px;color:#555">Boa leitura!<br/>Renaldo Rezende</p>
  </div>`;

  const transporter = criarTransporte();

  const info = await transporter.sendMail({
    from: remetente,
    to: para,
    subject: `Sua coleção "${pacote.titulo}" — links para baixar`,
    html,
  });
  return info;
}

module.exports = { enviarEmailEntrega, enviarEmailEntregaPacote };
