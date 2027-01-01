// Boas-vindas automáticas da lista do livro (dispara a cada envio de formulário do Netlify).
// Envia pelo Gmail da Governança Existencial via SMTP (senha de app em GMAIL_APP_PASSWORD), sem dependências.
import tls from "node:tls";
import net from "node:net";
import { DG, DGF, DGA } from "../lib/diag.mjs";
import { createHash } from "node:crypto";

const FROM = "contatogovernancaexistencial@gmail.com";
const PDF = "https://governancaexistencial.com.br/apresentacao.pdf";
const GUIA = "https://governancaexistencial.com.br/guia-2027.pdf";

const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function mensagem(to) {
  const turmaAberta = new Date().toISOString().slice(0, 10) < "2027-01-19";
  const GUIA_P = "https://governancaexistencial.com.br/guia";
  const TURMA_L = "https://essencial.governancaexistencial.com.br/kit/turma.html?o=boasvindas";
  const txt = `Olá! Que bom ter você na lista do livro da Governança Existencial · Princípios de Alta Performance. Quando o livro sair, você é avisado antes de todo mundo.

1. Seu presente: o Guia 2027. Em 10 minutos você descobre qual pilar da sua vida pede cuidado primeiro.
${GUIA_P}
` + (turmaAberta ? `
2. Coloque em prática com a gente: a Turma 1 · 30 dias para governar sua vida é grátis, 100% online e começa na terça, 19/01.
${TURMA_L}
` : "") + `
Pra frente e pra cima!
Andre Ocana · Governança Existencial

Para sair da lista, é só responder este e-mail com a palavra "sair".`;
  const BT = (href, t, sec) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 0"><tr><td align="center" style="border-radius:10px;${sec ? "background:#fff;border:2px solid #14213d" : "background:#14213d"}"><a href="${href}" style="display:block;padding:13px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:${sec ? "#14213d" : "#f6f1e7"}">${t}</a></td></tr></table>`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">O LIVRO · PREVISÃO: 2027</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 14px">Você está na lista!\u00a0📘</h1>
<p style="font-size:16px;line-height:1.6;margin:0">Que bom ter você. Quando o livro sair, você é avisado antes de todo mundo.</p>
<div style="background:#fff;border-radius:14px;padding:18px;margin:20px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>1. Seu presente: o Guia 2027</b><br>Em 10 minutos você descobre qual pilar da sua vida pede cuidado primeiro.</p>
${BT(GUIA_P, "Abrir o Guia 2027")}
</div>
${turmaAberta ? `<div style="background:#fff;border-radius:14px;padding:18px;margin:14px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>2. Coloque em prática com a gente</b><br>A Turma 1 · 30 dias para governar sua vida é grátis, 100% online e começa na <b>terça, 19/01</b>.</p>
${BT(TURMA_L, "Entrar na Turma 1 grátis", 1)}
</div>` : ""}
<p style="font-size:16px;line-height:1.6;margin:22px 0 0"><b>Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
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


const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nivel = (n) => (n <= 50 ? "Precisa de atenção" : n <= 75 ? "Em construção" : "Base firme");
const CANAL = "https://whatsapp.com/channel/0029Vb9iCSf9cDDgB5s7Zy1B";

function mensagemDiag(to, d) {
  const K = ["deus", "saude", "familia", "trabalho"];
  const N = {}; K.forEach((k) => { const v = parseInt(d["nota_" + k], 10); N[k] = isNaN(v) ? 0 : Math.max(0, Math.min(100, v)); });
  const g = Math.round(K.reduce((a, k) => a + N[k], 0) / 4);
  let lo = K[0]; K.forEach((k) => { if (N[k] < N[lo]) lo = k; });
  const p = DG[lo], nv = nivel(N[lo]);
  const nome = String(d.nome || "").trim().slice(0, 40);
  const oi = nome ? `Oi, ${esc(nome)}!` : "Oi!";
  const barras = K.map((k) => `<tr><td style="padding:5px 0;font-size:14px;width:80px">${DG[k].n}</td><td style="padding:5px 8px"><div style="background:#eee4cf;border-radius:5px;height:10px"><div style="background:${DG[k].c};width:${N[k]}%;height:10px;border-radius:5px"></div></div></td><td style="font-weight:bold;width:30px;text-align:right">${N[k]}</td></tr>`).join("");
  const acoes = p.a[nv].map(([t, x], i) => `<p style="margin:10px 0;padding:10px 12px;background:#fbf7ee;border:1px solid #ecdfc3;border-radius:10px;font-size:15px"><b>${i + 1}. ${esc(t)}</b><br><span style="color:#3d4658">${esc(x)}</span></p>`).join("");
  const outros = K.filter((k) => k !== lo).map((k) => { const [t, x] = DG[k].a[nivel(N[k])][0]; return `<li style="margin:6px 0"><b>${DG[k].n}:</b> ${esc(t)}. ${esc(x)}</li>`; }).join("");
  const txt = `${nome ? "Oi, " + nome + "!" : "Oi!"}

Aqui está o seu Diagnóstico dos 4 pilares (de 0 a 100):
${K.map((k) => DG[k].n + ": " + N[k] + " (" + nivel(N[k]) + ")").join("\n")}
Seu pilar mais frágil: ${p.n} (${N[lo]} de 100). É por onde começar. Não existe nota final: o resultado é o seu perfil.

Por onde começar: ${p.n} (${nv})
${p.a[nv].map(([t, x], i) => (i + 1) + ". " + t + ": " + x).join("\n")}

"${p.v[0]}" (${p.v[1]})

${DGF}

Canal do livro no WhatsApp: ${CANAL}
Pra frente e pra cima!
Governança Existencial · Princípios de Alta Performance

${DGA}
Para sair da lista, é só responder este e-mail com a palavra "sair".`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">DIAGNÓSTICO DOS 4 PILARES</p>
<h1 style="font-family:Georgia,serif;font-size:24px;line-height:1.25;margin:0 0 10px">${oi} Aqui está o seu diagnóstico.</h1>
<p style="font-size:15px;line-height:1.6">Seu pilar mais frágil: <b style="font-size:20px">${p.n}</b> (${N[lo]} de 100). É por onde começar.<br><span style="color:#6b6457;font-size:13px">Não existe nota final: o resultado é o seu perfil.</span></p>
<table style="width:100%;border-collapse:collapse;margin:8px 0 14px">${barras}</table>
<p style="font-size:12px;letter-spacing:1.5px;color:${p.c};font-weight:bold;margin:18px 0 0">POR ONDE COMEÇAR · ${p.n.toUpperCase()} · ${nv.toUpperCase()}</p>
<h2 style="font-family:Georgia,serif;font-size:20px;margin:4px 0 6px">3 ações para fazer hoje</h2>
${acoes}
<p style="border-left:3px solid #c9a24e;padding:4px 0 4px 12px;font-family:Georgia,serif;font-style:italic;font-size:15px;line-height:1.5">“${esc(p.v[0])}”<br><span style="font-style:normal;font-family:Arial;font-size:12px;color:#a8822f;font-weight:bold">${esc(p.v[1])}</span></p>
<p style="font-size:14px;font-weight:bold;margin:16px 0 4px">Nos outros pilares</p><ul style="padding-left:18px;font-size:14px;line-height:1.5">${outros}</ul>
<p style="font-size:15px;line-height:1.6">${esc(DGF)}</p>
<p style="margin:18px 0"><a href="${CANAL}" style="display:inline-block;background:#14213d;color:#f6f1e7;text-decoration:none;font-weight:bold;padding:13px 20px;border-radius:30px">Seguir o canal do livro</a></p>
<p style="font-size:14px;line-height:1.6">O livro da Governança Existencial · Princípios de Alta Performance chega no 1º trimestre de 2027. Você fica sabendo antes de todo mundo.</p>
<p style="font-size:16px"><b>Pra frente e pra cima!</b><br>Governança Existencial</p>
<p style="font-size:12px;color:#8a8f99;margin-top:22px">${esc(DGA)}<br>Para sair da lista, é só responder este e-mail com a palavra "sair".</p>
</div></body></html>`;
  const bnd = "ge" + Date.now().toString(36);
  return [
    `From: =?UTF-8?B?${b64("Governança Existencial")}?= <${FROM}>`,
    `To: <${to}>`,
    `Reply-To: <${FROM}>`,
    `Subject: =?UTF-8?B?${b64("Seu Diagnóstico dos 4 pilares 🧭")}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${bnd}@governancaexistencial.com.br>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bnd}"`,
    "",
    `--${bnd}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(txt)),
    `--${bnd}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(html)),
    `--${bnd}--`, "",
  ].join("\r\n");
}

const ORIG = { st: "story", ad: "anúncio Meta", adc: "anúncio Meta (carrossel)", gads: "Google Ads", ig: "bio do Instagram", dm: "direct", bv: "boas-vindas do direct", qr: "QR dos PDFs", guia: "QR do Guia", site: "site", direto: "acesso direto", volta: "e-mail de volta", turma: "link da Turma", wa: "WhatsApp", app: "app", gf: "app financeiro" };
export function origemTxt(pil) {
  const p = String(pil || "");
  if (/^plannerjan/.test(p)) { const o = p.replace(/^plannerjan_?/, "").toLowerCase(); return "Planner grátis (janeiro) · " + (ORIG[o] || o || "direto"); }
  const m = p.match(/^(biblioteca|turmasaiu|apresentacao)_([a-z0-9]+)(?:_([a-z0-9]+))?/i);
  if (!m) return p || "-";
  const lugar = m[1] === "biblioteca" ? (m[3] === "turma" ? "Página da Turma" : "Biblioteca") : m[1] === "apresentacao" ? "Página do livro" : "Página da Turma";
  const o = m[2].toLowerCase();
  const de = ORIG[o] || (o.startsWith("app") ? "app" : o.startsWith("site") ? "site" : o);
  const MAT = { gui: "Guia 2027", des: "Kit Desafios", apr: "Apresentação do livro", kids: "Tesouro da Lia e do Léo", jov: "Tesouro Jovem", dia: "Diagnóstico", apps: "Comece em 5 minutos" };
  const mat = m[1] === "biblioteca" && m[3] && m[3] !== "turma" ? ` · ${MAT[m[3]] || m[3]}` : "";
  return `${lugar} · ${de}${mat}`;
}

function aviso(p) {
  const d = p.data || {}, f = p.form_name;
  const pil = String(d.pilar || "");
  const sub = f === "diagnostico" ? `Novo diagnóstico: ${d.nome || "sem nome"} · ${pil}` : /^plannerjan/.test(pil) ? "Pegou o planner grátis" : /turmasaiu/.test(pil) ? "Saiu da Turma 1" : /turma/.test(pil) ? "Novo cadastro na Turma 1 (e-mail)" : "Novo cadastro na lista do livro";
  const ehTurma = f !== "diagnostico" && /turma/.test(pil);
  const ehDiag = f === "diagnostico" || d.nota_deus || d.nota_saude || d.nota_familia || d.nota_trabalho;
  const linhas = [sub, "", `Contato: ${d.contato || "-"}`];
  if (f !== "diagnostico") linhas.push(`Origem: ${origemTxt(pil)}`);
  if (ehDiag && !ehTurma) linhas.push(`Notas: Deus ${d.nota_deus || "-"} · Saúde ${d.nota_saude || "-"} · Família ${d.nota_familia || "-"} · Trabalho ${d.nota_trabalho || "-"}`, `Pilar mais baixo: ${f === "diagnostico" ? (pil || "-") + (d.nivel ? " (" + d.nivel + ")" : "") : "-"}`);
  if (ehTurma && !/turmasaiu/.test(pil)) linhas.push("", "Este aviso é do cadastro por e-mail na página da Turma, não do canal. A pessoa recebeu o e-mail de boas-vindas, com o botão para entrar no canal (o canal é o 2º passo e é opcional).");
  linhas.push("", `Formulário: ${f} · código ${pil || "-"}`, "Aviso automático do site governancaexistencial.com.br");
  const txt = linhas.join("\n");
  const bnd = "ga" + Date.now().toString(36);
  return [`From: =?UTF-8?B?${b64("Site Governança Existencial")}?= <${FROM}>`, `To: <${FROM}>`, `Subject: =?UTF-8?B?${b64("🔔 " + sub)}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <${bnd}@governancaexistencial.com.br>`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(txt)), ""].join("\r\n");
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


// Turma 1 (30 dias, grátis): boas-vindas próprias para quem se inscreve pela Biblioteca com pilar *_turma_*
const CANAL_TURMA = "https://www.instagram.com/channel/SnXnP1wb-Hd0mJwl/"; // canal de transmissão do Instagram da Turma 1
function mensagemTurma(to) {
  const APP = "https://essencial.governancaexistencial.com.br/app/?o=turma";
  const GUIA_P = "https://governancaexistencial.com.br/guia";
  const ROT = "https://essencial.governancaexistencial.com.br/kit/roteiro.html?o=turmaemail";
  const PLAN = "https://essencial.governancaexistencial.com.br/kit/planner.html?o=turmaemail";
  const JAN = Date.now() < Date.parse("2027-02-01T03:00:00Z"); // planner + app grátis até 31/01/2027
  const txt = `Você está na Turma 1! 🎉

Os 30 dias começam na terça, 19/01/2027. É grátis, online e no seu tempo: sem horário marcado, sem encontro ao vivo.

Até lá, são 2 passos:

1. Abra o app grátis e deixe na tela do celular. É nele que você faz o diagnóstico, as 4 tarefas do dia e vê o seu antes e depois.
${APP}
(Já tem o app? Abra pelo ícone e toque em "Está na Turma 1? Toque aqui".)

2. Entre no canal "Turma 1 · Governança Existencial" no Instagram. Os avisos e o passo de cada semana também saem por lá.
Pelo celular: ${CANAL_TURMA}
Se o link não abrir, vá ao perfil @governancaexistencial: o canal fica logo abaixo da bio.
${JAN ? `
Seu presente de janeiro: o planner Governe sua Vida (90 dias, para imprimir) e o app liberado por 1 ano, grátis até 31/01.
${PLAN}
` : ""}
Como funciona:
• Terça: chega neste e-mail e no canal o princípio da semana e uma tarefa simples para cada pilar (Deus, Saúde, Família e Trabalho).
• No dia a dia: o app acompanha, com 4 tarefas simples e um espaço para anotar como foi o dia.
• Sábado: você marca o que fez e envia pelo app, em 10 segundos. Ninguém da turma vê o que você mandou.

O roteiro das 4 semanas, de 19/01 a 15/02: ${ROT}

Se quiser começar antes, faça o diagnóstico do Guia 2027: ${GUIA_P}

Para receber tudo, marque este e-mail como "não é spam" ou mova para a caixa principal.

Conhece alguém que quer começar 2027 diferente? Encaminhe este e-mail para essa pessoa.

Até terça, 19/01. Pra frente e pra cima!
Andre Ocana · Governança Existencial
${JAN ? "" : `
P.S. Quer ir além dos 30 dias? O planner Governe sua Vida tem 90 dias de plano para imprimir e libera o app completo por 1 ano, por R$ 19,90: ${PLAN}
`}
Para sair, é só responder este e-mail com a palavra "sair".`;
  const BT = (href, t, sec) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 0"><tr><td align="center" style="border-radius:10px;${sec ? "background:#fff;border:2px solid #14213d" : "background:#14213d"}"><a href="${href}" style="display:block;padding:13px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:${sec ? "#14213d" : "#f6f1e7"}">${t}</a></td></tr></table>`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">TURMA 1 · GRÁTIS · 19/01 A 15/02</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 14px">Você está na Turma 1! 🎉</h1>
<p style="font-size:16px;line-height:1.6;margin:0">Os 30 dias começam na <b>terça, 19/01</b>. É online e no seu tempo: sem horário marcado, sem encontro ao vivo. Até lá, são só 2 passos:</p>
<div style="background:#fff;border-radius:14px;padding:18px;margin:20px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>1. Abra o app grátis</b><br>Nele você faz o diagnóstico e as 4 tarefas do dia. Deixe na tela do celular.</p>
${BT(APP, "Abrir o app")}
</div>
<div style="background:#fff;border-radius:14px;padding:18px;margin:14px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>2. Entre no canal da Turma</b><br>Os avisos e o passo de cada semana também saem por lá.</p>
${BT(CANAL_TURMA, "Entrar no canal", 1)}
<p style="font-size:13px;line-height:1.5;color:#5a6274;margin:10px 0 0">Não abriu? No perfil @governancaexistencial, o canal fica logo abaixo da bio.</p>
</div>
${JAN ? `<div style="background:#fdf8ea;border:1px dashed #a8822f;border-radius:14px;padding:18px;margin:14px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>🎁 Seu presente de janeiro</b><br>O planner Governe sua Vida (90 dias, para imprimir) e o app por 1 ano, grátis até 31/01.</p>
${BT(PLAN, "Pegar o meu planner", 1)}
</div>` : ""}
<p style="font-size:16px;line-height:1.6;margin:22px 0 0"><b>Como funciona:</b> toda terça chega, aqui no e-mail e no canal, o princípio da semana e uma tarefa simples em cada pilar: Deus, Saúde, Família e Trabalho.</p>
${BT(ROT, "Ver o roteiro das 4 semanas", 1)}
<p style="font-size:14px;line-height:1.6;color:#5a6274;margin:20px 0 0">Para não perder nada, marque este e-mail como "não é spam" ou mova para a caixa principal.</p>
<p style="font-size:15px;line-height:1.6;margin:14px 0 0">Conhece alguém que quer começar 2027 diferente? Encaminhe este e-mail para essa pessoa.</p>
<p style="font-size:16px;line-height:1.6"><b>Até terça, 19/01. Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
<p style="font-size:12px;color:#8a8f99;margin-top:24px">Para sair, é só responder este e-mail com a palavra "sair".</p>
</div></body></html>`;
  const bnd = "gt" + Date.now().toString(36);
  return [
    `From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`,
    `To: <${to}>`,
    `Reply-To: <${FROM}>`,
    `Subject: =?UTF-8?B?${b64("Você está na Turma 1 · começamos terça, 19/01 🎉")}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${bnd}@governancaexistencial.com.br>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bnd}"`,
    "",
    `--${bnd}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(txt)),
    `--${bnd}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(html)),
    `--${bnd}--`,
    "",
  ].join("\r\n");
}

function mensagemSaiuTurma(to) {
  const VOLTA = "https://essencial.governancaexistencial.com.br/kit/turma.html?o=volta";
  const txt = `Você saiu da Turma 1

Recebemos o seu pedido: você saiu da Turma 1 · 30 dias para governar sua vida. Os e-mails da Turma param por aqui.

Falta só um detalhe: se ainda estiver no canal "Turma 1 · Governança Existencial" no Instagram, toque no nome do canal, no topo, e em "Sair do canal".

Mudou de ideia? A porta continua aberta. Para voltar: ${VOLTA}

Obrigado por ter vindo. Pra frente e pra cima!
Andre Ocana · Governança Existencial`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">TURMA 1 · 30 DIAS</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 14px">Você saiu da Turma 1</h1>
<p style="font-size:16px;line-height:1.6;margin:0">Recebemos o seu pedido. Os e-mails da Turma param por aqui.</p>
<div style="background:#fff;border-radius:14px;padding:18px;margin:20px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>Falta só um detalhe</b><br>Se ainda estiver no canal "Turma 1 · Governança Existencial" no Instagram, toque no nome do canal, no topo, e em <b>Sair do canal</b>.</p>
</div>
<div style="background:#fff;border-radius:14px;padding:18px;margin:14px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>Mudou de ideia?</b><br>A porta continua aberta. É só voltar.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 0"><tr><td align="center" style="border-radius:10px;background:#14213d"><a href="${VOLTA}" style="display:block;padding:13px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:#f6f1e7">Voltar para a Turma</a></td></tr></table>
</div>
<p style="font-size:16px;line-height:1.6;margin:22px 0 0"><b>Obrigado por ter vindo. Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
</div></body></html>`;
  const bnd = "gs" + Date.now().toString(36);
  return [
    `From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`,
    `To: <${to}>`,
    `Reply-To: <${FROM}>`,
    `Subject: =?UTF-8?B?${b64("Você saiu da Turma 1 · a porta continua aberta")}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${bnd}@governancaexistencial.com.br>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bnd}"`,
    "",
    `--${bnd}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(txt)),
    `--${bnd}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(html)),
    `--${bnd}--`,
    "",
  ].join("\r\n");
}

// Planner + app grátis em janeiro/2027 (pedido do André em 01/01/2027): e-mail com os links de download e o app.
function mensagemPlanner(to) {
  const LK = process.env.KIT_LISTA_CHAVE || "";
  const hk = (x) => createHash("sha256").update(String(x)).digest("hex");
  const k = hk(String(to).toLowerCase()).slice(0, 32), h = hk(LK + ":gratis:" + k).slice(0, 24);
  const BX = `https://essencial.governancaexistencial.com.br/.netlify/functions/kit?baixar=1&g=${k}&h=${h}`;
  const FV = BX + "&v=fv", APP = "https://essencial.governancaexistencial.com.br/app/?convite=GOVERNE27&o=pl&u=" + k + "." + h;
  const txt = `Seu planner Governe sua Vida chegou

Que bom ter você aqui. Em janeiro, o planner e o app são presente.

1. Baixe o planner
Para imprimir frente e verso: ${FV}
Versão só frente: ${BX}

2. Ative o app (liberado por 1 ano): ${APP}

Como começar: imprima só as 2 folhas do diagnóstico e responda com verdade. O resto vem uma semana de cada vez.

Pra frente e pra cima!
Andre Ocana · Governança Existencial`;
  const bt = (href, t, cor) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:12px 0 0"><tr><td align="center" style="border-radius:10px;background:${cor || "#14213d"}"><a href="${href}" style="display:block;padding:13px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:#f6f1e7">${t}</a></td></tr></table>`;
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">GOVERNE SUA VIDA · PLANNER + APP</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 14px">Seu planner chegou</h1>
<p style="font-size:16px;line-height:1.6;margin:0">Que bom ter você aqui. Em janeiro, o planner e o app são presente.</p>
<div style="background:#fff;border-radius:14px;padding:18px;margin:20px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>1. Baixe o planner</b><br>Escolha pelo jeito que a sua impressora imprime.</p>
${bt(FV, "Baixar · frente e verso")}
${bt(BX, "Baixar · só frente", "#a8822f")}
</div>
<div style="background:#fff;border-radius:14px;padding:18px;margin:14px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>2. Ative o app</b><br>Liberado por 1 ano.</p>
${bt(APP, "Abrir o app")}
</div>
<p style="font-size:16px;line-height:1.6;margin:20px 0 0"><b>Como começar:</b> imprima só as 2 folhas do diagnóstico e responda com verdade. O resto vem uma semana de cada vez.</p>
<p style="font-size:16px;line-height:1.6;margin:22px 0 0"><b>Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
</div></body></html>`;
  const bnd = "gp" + Date.now().toString(36);
  return [
    `From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`,
    `To: <${to}>`,
    `Reply-To: <${FROM}>`,
    `Subject: =?UTF-8?B?${b64("Seu planner Governe sua Vida chegou 📘")}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${bnd}@governancaexistencial.com.br>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bnd}"`,
    "",
    `--${bnd}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(txt)),
    `--${bnd}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(html)),
    `--${bnd}--`,
    "",
  ].join("\r\n");
}

export default async (req) => {
  try {
    const body = await req.json();
    const p = body.payload || {};
    if (p.form_name !== "lista-imersao" && p.form_name !== "diagnostico") return new Response("ignorado");
    const v = String((p.data && p.data.contato) || "").trim();
    const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
    if (!pass) { console.log("GMAIL_APP_PASSWORD ausente"); return new Response("sem senha"); }
    try { await smtpSend({ user: FROM, pass, to: FROM, data: aviso(p) }); } catch (e) { console.log("falha aviso:", e.message); }
    if (!isEmail(v)) return new Response("sem e-mail");
    if (p.form_name === "lista-imersao" && process.env.KIT_LISTA_CHAVE) {
      try { await fetch("https://essencial.governancaexistencial.com.br/.netlify/functions/kit?lead=1", { method: "POST", headers: { "x-lista": process.env.KIT_LISTA_CHAVE, "Content-Type": "application/json" }, body: JSON.stringify({ email: v, o: (p.data && p.data.pilar) || "" }) }); } catch (e) { console.log("lead", e.message); }
    }
    const pil = String((p.data && p.data.pilar) || "");
    const saiu = p.form_name === "lista-imersao" && /turmasaiu/.test(pil);
    const ehPlanner = p.form_name === "lista-imersao" && /^plannerjan/.test(pil);
    const ehTurma = p.form_name === "lista-imersao" && !saiu && !ehPlanner && /turma/.test(pil);
    const data = p.form_name === "diagnostico" ? mensagemDiag(v, p.data || {}) : ehPlanner ? mensagemPlanner(v) : saiu ? mensagemSaiuTurma(v) : ehTurma ? mensagemTurma(v) : mensagem(v);
    await smtpSend({ user: FROM, pass, to: v, data });
    console.log("boas-vindas enviadas");
    return new Response("enviado");
  } catch (e) {
    console.log("falha boas-vindas:", e.message);
    return new Response("erro", { status: 200 });
  }
};

export { mensagem, mensagemDiag, mensagemTurma, mensagemSaiuTurma, mensagemPlanner, aviso };
