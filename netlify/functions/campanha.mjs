// Campanhas pontuais aprovadas pelo André (chat principal). POST ?c=<campanha> JSON {to, sair} com o cabeçalho x-lista (KIT_LISTA_CHAVE).
// ano: lista do livro (fora da Turma), 02/01/2027 · turma14: quem está na Turma 1, 05/01/2027.
import crypto from "node:crypto";
import { smtpSend } from "./submission-created.mjs";

const FROM = "contatogovernancaexistencial@gmail.com";
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
const hk = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");
const ESS = "https://essencial.governancaexistencial.com.br";
const BT = (href, t) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0 0"><tr><td align="center" style="border-radius:10px;background:#14213d"><a href="${href}" style="display:block;padding:14px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:#f6f1e7">${t}</a></td></tr></table>`;
const casca = (kick, titulo, corpo, sair) => `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">${kick}</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 14px">${titulo}</h1>
${corpo}
<p style="font-size:16px;line-height:1.6;margin:22px 0 0"><b>Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
<p style="font-size:12px;color:#8a8f99;margin-top:24px">Você recebeu porque entrou na lista do livro. <a href="${sair}" style="color:#8a8f99">Não quero mais receber</a></p>
</div></body></html>`;
const P = (t) => `<p style="font-size:16px;line-height:1.6;margin:14px 0 0">${t}</p>`;

function ano(sair) {
  const INT = ESS + "/kit/ver.html?m=apr&o=emailano", TUR = ESS + "/kit/turma.html?o=emailano";
  const assunto = "Feliz 2027: o primeiro capítulo é seu";
  const txt = `Olá!

2027 começou, e quero começar com você.

Separei para você a introdução do livro que estou escrevendo: por que escrevo e o que ele vai te ensinar. Leva 5 minutos:
${INT}

Quer colocar em prática agora?
A Turma 1 começa terça, 19/01. São 30 dias, grátis e online:
• uma tarefa simples por semana em cada pilar: Deus, Saúde, Família e Trabalho;
• você faz no seu tempo, pelo celular;
• ninguém vê as suas respostas.

Quero entrar na Turma 1: ${TUR}

Um pedido: encaminhe este e-mail para uma pessoa que você quer ver crescer em 2027.

Pra frente e pra cima!
Andre Ocana · escrevendo o livro Governança Existencial

Não quero mais receber: ${sair}`;
  const html = casca("FELIZ 2027", "O primeiro capítulo é seu",
    P("2027 começou, e quero começar com você.") +
    P(`Separei para você a introdução do livro que estou escrevendo: por que escrevo e o que ele vai te ensinar. Leva 5 minutos: <a href="${INT}" style="color:#a8822f;font-weight:bold">ler a introdução</a>.`) +
    `<div style="background:#fff;border-radius:14px;padding:18px;margin:22px 0 0">
<p style="font-size:16px;line-height:1.5;margin:0"><b>Quer colocar em prática agora?</b><br>A Turma 1 começa <b>terça, 19/01</b>. São 30 dias, grátis e online:</p>
<p style="font-size:15px;line-height:1.7;margin:10px 0 0">• uma tarefa simples por semana em cada pilar: Deus, Saúde, Família e Trabalho;<br>• você faz no seu tempo, pelo celular;<br>• ninguém vê as suas respostas.</p>
${BT(TUR, "Quero entrar na Turma 1")}</div>` +
    P("Um pedido: <b>encaminhe este e-mail para uma pessoa</b> que você quer ver crescer em 2027."), sair);
  return { assunto, txt, html };
}

function turma14(sair) {
  const APP = ESS + "/app/?o=turma";
  const CANAL = "https://www.instagram.com/channel/SnXnP1wb-Hd0mJwl/";
  const ind = `Vem fazer a Turma 1 da Governança Existencial comigo? São 30 dias, grátis e online, uma tarefa simples por semana em Deus, Saúde, Família e Trabalho. Começa terça, 19/01: ${ESS}/kit/turma.html?o=indica`;
  const WA = "https://wa.me/?text=" + encodeURIComponent(ind);
  const assunto = "Faltam 14 dias para a Turma 1";
  const txt = `Olá!

Que bom ter você na Turma 1. Começamos terça, 19/01.

Até lá, só duas coisas:
1. Deixe o app na tela do celular: ${APP}
2. Confira se você está no canal "Turma 1 · Governança Existencial" no Instagram. É lá que chega a tarefa de cada terça.
Entrar no canal (pelo celular): ${CANAL}
Se o link não abrir, vá ao perfil @governancaexistencial: o canal fica logo abaixo da bio.

E um pedido: traga uma pessoa.
"Melhor é serem dois do que um, porque têm melhor paga do seu trabalho." (Eclesiastes 4:9, ARC)

Convidar alguém pelo WhatsApp: ${WA}

Você também está na lista do livro: vai saber primeiro quando ele sair.

Pra frente e pra cima!
Andre Ocana

Não quero mais receber: ${sair}`;
  const html = casca("TURMA 1 · COMEÇA TERÇA, 19/01", "Faltam 14 dias",
    P("Que bom ter você na Turma 1. Até lá, só duas coisas:") +
    `<div style="background:#fff;border-radius:14px;padding:18px;margin:18px 0 0">
<p style="font-size:16px;line-height:1.6;margin:0"><b>1.</b> Deixe o app na tela do celular: <a href="${APP}" style="color:#a8822f;font-weight:bold">abrir o app</a>.</p>
<p style="font-size:16px;line-height:1.6;margin:10px 0 0"><b>2.</b> Confira se você está no canal <b>"Turma&nbsp;1&nbsp;· Governança&nbsp;Existencial"</b> no Instagram. É lá que chega a tarefa de cada terça.</p>
${BT(CANAL, "Entrar no canal")}
<p style="font-size:13px;line-height:1.5;margin:6px 0 0;color:#5a6274">Abra pelo celular. Se não abrir, vá ao perfil @governancaexistencial: o canal fica logo abaixo da bio.</p></div>` +
    P("E um pedido: <b>traga uma pessoa.</b>") +
    `<p style="font-family:Georgia,serif;font-style:italic;font-size:16px;line-height:1.5;margin:12px 0 0">"Melhor é serem dois do que um, porque têm melhor paga do seu trabalho."<br><span style="font-style:normal;font-size:13px;color:#a8822f">Eclesiastes 4:9 (ARC)</span></p>` +
    BT(WA, "Convidar alguém pelo WhatsApp") +
    P(`<span style="font-size:14px;color:#5a6274">Você também está na lista do livro: vai saber primeiro quando ele sair.</span>`), sair);
  return { assunto, txt, html };
}

const CAMP = { ano, turma14 };

export default async (req) => {
  const LK = process.env.KIT_LISTA_CHAVE || "";
  if (req.method !== "POST" || !LK || hk(req.headers.get("x-lista") || "") !== hk(LK)) return new Response("não autorizado", { status: 403 });
  const c = new URL(req.url).searchParams.get("c"); const f = CAMP[c]; if (!f) return new Response("campanha?", { status: 400 });
  let m; try { m = await req.json(); } catch { return new Response("json inválido", { status: 400 }); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.to || "") || !/^https:\/\//.test(m.sair || "")) return new Response("dados inválidos", { status: 400 });
  const { assunto, txt, html } = f(m.sair);
  const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  const bnd = "cp" + Date.now().toString(36);
  const data = [`From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`, `To: <${m.to}>`, `Reply-To: <${FROM}>`, `Subject: =?UTF-8?B?${b64((m.teste ? "[TESTE] " : "") + assunto)}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <${bnd}@governancaexistencial.com.br>`, `List-Unsubscribe: <${m.sair}>`, "MIME-Version: 1.0", `Content-Type: multipart/alternative; boundary="${bnd}"`, "",
    `--${bnd}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(txt)),
    `--${bnd}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(html)), `--${bnd}--`, ""].join("\r\n");
  try { await smtpSend({ user: FROM, pass, to: m.to, data }); return new Response("enviado"); }
  catch (e) { console.log("falha campanha", e.message); return new Response("falha: " + e.message, { status: 502 }); }
};
