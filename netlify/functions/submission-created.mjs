// Boas-vindas automáticas da lista do livro (dispara a cada envio de formulário do Netlify).
// Envia pelo Gmail da Governança Existencial via SMTP (senha de app em GMAIL_APP_PASSWORD), sem dependências.
import tls from "node:tls";
import net from "node:net";

const FROM = "contatogovernancaexistencial@gmail.com";
const PDF = "https://governancaexistencial.com.br/apresentacao.pdf";

const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function mensagem(to) {
  const txt = `Oi!

Obrigado por entrar na lista do livro da Governança Existencial · Princípios de Alta Performance.
Você vai receber a data do livro em primeira mão, antes de todo mundo.

O seu presente, a Apresentação "A história por trás da obra", está aqui:
${PDF}

Enquanto isso, escolha uma ação simples para esta semana: uma refeição sem celular com quem você ama, uma noite de sono no horário ou cinco minutos de silêncio com Deus antes de começar o dia.

Pra frente e pra cima!
Governança Existencial · Princípios de Alta Performance
governancaexistencial.com.br · @governancaexistencial

Para sair da lista, é só responder este e-mail com a palavra "sair".`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">O LIVRO · 1º TRIMESTRE DE 2027</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 16px">Você está na lista! 📘</h1>
<p style="font-size:16px;line-height:1.6">Obrigado por entrar na lista do livro da <b>Governança Existencial · Princípios de Alta Performance</b>. Você vai receber a data do livro em primeira mão, antes de todo mundo.</p>
<p style="font-size:16px;line-height:1.6">Aqui está o seu presente:</p>
<p style="margin:20px 0"><a href="${PDF}" style="display:inline-block;background:#14213d;color:#f6f1e7;text-decoration:none;font-weight:bold;padding:14px 22px;border-radius:30px">Baixar a Apresentação (PDF)</a></p>
<p style="font-size:15px;line-height:1.6">Enquanto isso, escolha uma ação simples para esta semana: uma refeição sem celular com quem você ama, uma noite de sono no horário ou cinco minutos de silêncio com Deus antes de começar o dia.</p>
<p style="font-size:16px;line-height:1.6"><b>Pra frente e pra cima!</b><br>Governança Existencial · Princípios de Alta Performance</p>
<p style="font-size:13px;line-height:1.6;color:#5a6274"><a href="https://governancaexistencial.com.br" style="color:#14213d">governancaexistencial.com.br</a> · <a href="https://www.instagram.com/governancaexistencial" style="color:#14213d">@governancaexistencial</a></p>
<p style="font-size:12px;color:#8a8f99;margin-top:24px">Para sair da lista, é só responder este e-mail com a palavra "sair".</p>
</div></body></html>`;
  const bnd = "ge" + Date.now().toString(36);
  return [
    `From: =?UTF-8?B?${b64("Governança Existencial")}?= <${FROM}>`,
    `To: <${to}>`,
    `Reply-To: <${FROM}>`,
    `Subject: =?UTF-8?B?${b64("Você está na lista do livro 📘")}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${bnd}@governancaexistencial.com.br>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bnd}"`,
    "",
    `--${bnd}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap(b64(txt)),
    `--${bnd}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap(b64(html)),
    `--${bnd}--`,
    "",
  ].join("\r\n");
}

export function smtpSend({ host = "smtp.gmail.com", port = 465, plain = false, user, pass, to, data }) {
  return new Promise((resolve, reject) => {
    const sock = plain ? net.connect(port, host) : tls.connect({ host, port, servername: host });
    sock.setEncoding("utf8");
    sock.setTimeout(15000, () => { sock.destroy(); reject(new Error("timeout")); });
    const steps = [
      [null, 220],
      ["EHLO governancaexistencial.com.br", 250],
      ["AUTH LOGIN", 334],
      [b64(user), 334],
      [b64(pass), 235],
      [`MAIL FROM:<${user}>`, 250],
      [`RCPT TO:<${to}>`, 250],
      ["DATA", 354],
      [data.replace(/\r\n\./g, "\r\n..") + "\r\n.", 250],
      ["QUIT", 221],
    ];
    let i = 0, buf = "";
    sock.on("data", (chunk) => {
      buf += chunk;
      const lines = buf.split("\r\n"); if (lines[lines.length - 1] !== "") return;
      const last = lines.filter(Boolean).pop() || "";
      if (/^\d{3}-/.test(last)) return; // resposta multilinha ainda chegando
      buf = "";
      const code = parseInt(last.slice(0, 3), 10);
      if (code !== steps[i][1]) { sock.destroy(); return reject(new Error(`SMTP ${steps[i][0] ? steps[i][0].split(" ")[0] : "greeting"}: ${last}`)); }
      i++;
      if (i >= steps.length) { sock.end(); return resolve(true); }
      sock.write(steps[i][0] + "\r\n");
    });
    sock.on("error", reject);
  });
}

export default async (req) => {
  try {
    const body = await req.json();
    const p = body.payload || {};
    if (p.form_name !== "lista-imersao") return new Response("ignorado");
    const v = String((p.data && p.data.contato) || "").trim();
    if (!isEmail(v)) return new Response("sem e-mail");
    const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
    if (!pass) { console.log("GMAIL_APP_PASSWORD ausente"); return new Response("sem senha"); }
    await smtpSend({ user: FROM, pass, to: v, data: mensagem(v) });
    console.log("boas-vindas enviadas");
    return new Response("enviado");
  } catch (e) {
    console.log("falha boas-vindas:", e.message);
    return new Response("erro", { status: 200 });
  }
};

export { mensagem };
