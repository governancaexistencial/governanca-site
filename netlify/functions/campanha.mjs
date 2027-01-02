// Campanhas pontuais aprovadas pelo André (chat principal). POST ?c=<campanha> JSON {to, sair} com o cabeçalho x-lista (KIT_LISTA_CHAVE).
// ano: lista do livro (fora da Turma), 02/01/2027 · turma14: quem está na Turma 1, 05/01/2027 · vespera, s1 a s4 e fim: quem está na Turma 1 (18/01, terças 19/01 a 09/02 e 16/02).
import crypto from "node:crypto";
import { smtpSend } from "./submission-created.mjs";

const FROM = "contatogovernancaexistencial@gmail.com";
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
const hk = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");
const ESS = "https://essencial.governancaexistencial.com.br";
const BT = (href, t) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0 0"><tr><td align="center" style="border-radius:10px;background:#14213d"><a href="${href}" style="display:block;padding:14px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:#f6f1e7">${t}</a></td></tr></table>`;
const casca = (kick, titulo, corpo, sair, motivo = "entrou na lista do livro") => `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px"></div>
<p style="font-size:12px;letter-spacing:2px;color:#a8822f;font-weight:bold;margin:22px 0 6px">${kick}</p>
<h1 style="font-family:Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 14px">${titulo}</h1>
${corpo}
<p style="font-size:16px;line-height:1.6;margin:22px 0 0"><b>Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
<p style="font-size:12px;color:#8a8f99;margin-top:24px">Você recebeu porque ${motivo}. <a href="${sair}" style="color:#8a8f99">Não quero mais receber</a></p>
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

// ---------- Turma 1: e-mails das terças (19/01, 26/01, 02/02 e 09/02), véspera (18/01) e fechamento (16/02) ----------
// Mesmo padrão em todos: pergunta da semana, o princípio, os 5 passos no app, 1 botão, 1 versículo (ARC) e 1 pedido.
const APPT = ESS + "/app/?o=turma&ir=turma";
const CANALT = "https://www.instagram.com/channel/SnXnP1wb-Hd0mJwl/";
const COMOT = ESS + "/kit/como-entrar.html?o=turmaemail";
const VS = (v, r) => `<p style="font-family:Georgia,serif;font-style:italic;font-size:16px;line-height:1.5;margin:20px 0 0">"${v}"<br><span style="font-style:normal;font-size:13px;color:#a8822f">${r} (ARC)</span></p>`;
const CX = (h) => `<div style="background:#fff;border-radius:14px;padding:18px;margin:20px 0 0">${h}</div>`;
const SEM = [
  { f: "Fundação", pr: "Fé e Sabedoria", q: "Onde eu estou de verdade?", as: "Semana 1 · Onde eu estou de verdade?",
    ab: "Hoje começa a Turma 1. A primeira semana é a Fundação: olhar a base antes de construir.",
    hi: "Davi era o mais novo da casa e cuidava das ovelhas quando foi escolhido. Não foi pela aparência nem pela força: foi pelo coração.",
    ex: "faça o diagnóstico dos 4 pilares e escolha os seus 3 princípios",
    v: "Porque o SENHOR não vê como vê o homem, pois o homem vê o que está diante dos olhos, porém o SENHOR olha para o coração.", r: "1 Samuel 16:7" },
  { f: "Construção", pr: "Servir", q: "O que eu construo um pouco por dia?", as: "Semana 2 · Um tijolo por dia",
    ab: "Começa a segunda semana: a Construção. Ninguém constrói de uma vez. É um tijolo por dia.",
    hi: "Entre ser escolhido e reinar, Davi esperou anos. Perdeu tudo num só dia, em Ziclague, e não parou: buscou forças em Deus e recuperou tudo.",
    ex: "escreva o que você vai começar, manter e parar",
    v: "Todavia, Davi se esforçou no SENHOR, seu Deus.", r: "1 Samuel 30:6" },
  { f: "Blindagem", pr: "Fidelidade no pequeno", q: "Como eu protejo o que construí?", as: "Semana 3 · Proteja o que você construiu",
    ab: "Começa a terceira semana: a Blindagem. É hora de proteger o que você construiu: a saúde, a família e o dinheiro guardado para os imprevistos.",
    hi: "Salomão podia pedir o que quisesse. Não pediu riqueza nem vida longa: pediu sabedoria para cuidar do que recebeu.",
    ex: "crie o seu Desafio: um valor que você escolhe, para um motivo que é seu",
    v: "A teu servo, pois, dá um coração entendido para julgar a teu povo, para que prudentemente discirna entre o bem e o mal.", r: "1 Reis 3:9" },
  { f: "Legado", pr: "Amor", q: "Construir ou multiplicar?", as: "Semana 4 · O que fica depois de você",
    ab: "Começa a última semana: o Legado. O que fica depois de você são as pessoas que você ajudou a crescer.",
    hi: "Davi construiu e preparou tudo para o filho. Salomão recebeu e multiplicou. Os dois precisaram da mesma base: temer a Deus.",
    ex: "escreva o seu 2027 em 1 página e refaça o diagnóstico para ver o quanto você avançou",
    v: "De tudo o que se tem ouvido, o fim é: Teme a Deus e guarda os seus mandamentos; porque este é o dever de todo homem.", r: "Eclesiastes 12:13" },
];
function semana(n, sair) {
  const s = SEM[n - 1];
  const passos = [`<b>Leia</b> o texto do livro sobre ${s.f === "Legado" ? "o" : "a"} <b>${s.f}</b>.`, `<b>Conheça a história</b> da semana, com as referências da Bíblia.`, `<b>Todo dia</b>, marque as 4 tarefas dos pilares.`, `<b>Exercício:</b> ${s.ex}.`, `<b>Sábado:</b> registre como foi a sua semana.`];
  const ped = "Um pedido: <b>conte a uma pessoa</b> o que você aprendeu nesta semana.";
  const txt = `Olá!

${s.ab}

A pergunta da semana: ${s.q}
O princípio: ${s.pr}.

${s.hi}

Nesta semana, no seu tempo:
${passos.map((p, i) => `${i + 1}. ${p.replace(/<\/?b>/g, "")}`).join("\n")}

Abrir a Semana ${n} no app: ${APPT}

Os recados da semana chegam também no canal da Turma, no Instagram: ${CANALT}

"${s.v}" (${s.r}, ARC)

${ped.replace(/<\/?b>/g, "")}

Pra frente e pra cima!
Andre Ocana

Não quero mais receber: ${sair}`;
  const html = casca(`TURMA 1 · SEMANA ${n} DE 4 · ${s.f.toUpperCase()}`, s.q,
    P(s.ab.replace(s.f, `<b>${s.f}</b>`)) + P(`O princípio da semana: <b>${s.pr}</b>.`) + P(s.hi) +
    CX(`<p style="font-size:16px;line-height:1.5;margin:0"><b>Nesta semana, no seu tempo:</b></p><p style="font-size:15px;line-height:1.75;margin:10px 0 0">${passos.map((p, i) => `${i + 1}. ${p}`).join("<br>")}</p>${BT(APPT, `Abrir a Semana ${n} no app`)}`) +
    P(`Os recados da semana chegam também no <a href="${CANALT}" style="color:#a8822f;font-weight:bold">canal da Turma</a>, no Instagram.`) +
    VS(s.v, s.r) + P(ped), sair, "entrou na Turma 1");
  return { assunto: s.as, txt, html };
}
function vespera(sair) {
  const assunto = "Amanhã começa a Turma 1 · veja como entrar";
  const como = ["Toda terça abre uma semana nova no app, na aba Turma.", "Você lê, conhece a história e faz um exercício simples, quando puder.", "Todo dia, marca as 4 tarefas dos pilares.", "No sábado, registra como foi."];
  const txt = `Olá!

Amanhã, terça, 19/01, começa a Turma 1. São 30 dias, online e no seu tempo: sem horário marcado, sem encontro ao vivo.

Primeira vez no app? São 3 passos:
1. Abra o app. Ele abre no navegador, sem loja e sem senha: ${APPT}
2. Toque em "Turma", no menu de baixo.
3. Leia o "Comece por aqui". Leva 5 minutos.

Passo a passo com as telas: ${COMOT}

Onde chegam os recados:
No canal da Turma, no Instagram (terça, quinta e sábado), e neste e-mail (toda terça). Ainda não está no canal? Entre agora: é por lá que avisamos tudo.
${CANALT}

Como vai ser:
${como.map((c, i) => `${i + 1}. ${c}`).join("\n")}

"Confia ao SENHOR as tuas obras, e teus pensamentos serão estabelecidos." (Provérbios 16:3, ARC)

Pra frente e pra cima!
Andre Ocana

Não quero mais receber: ${sair}`;
  const LS = (t) => `<p style="font-size:15px;line-height:1.75;margin:10px 0 0">${t}</p>`;
  const TT = (t) => `<p style="font-size:16px;line-height:1.5;margin:0"><b>${t}</b></p>`;
  const html = casca("TURMA 1 · COMEÇA AMANHÃ, TERÇA, 19/01", "Amanhã começamos",
    P("São 30 dias, online e <b>no seu tempo</b>: sem horário marcado, sem encontro ao vivo.") +
    CX(TT("Primeira vez no app? São 3 passos:") + LS(`1. Toque em <b>Abrir o app</b>. Ele abre no navegador, sem loja e sem senha.<br>2. Toque em <b>Turma</b>, no menu de baixo.<br>3. Leia o <b>Comece por aqui</b>. Leva 5 minutos.`) + BT(APPT, "Abrir o app") +
      `<p style="font-size:14px;line-height:1.5;margin:12px 0 0;text-align:center"><a href="${COMOT}" style="color:#a8822f;font-weight:bold">Ver como entrar, com as telas ›</a></p>`) +
    CX(TT("Onde chegam os recados") + LS("No <b>canal da Turma</b>, no Instagram (terça, quinta e sábado), e neste e-mail (toda terça). Ainda não está no canal? Entre agora: é por lá que avisamos tudo.") + BT(CANALT, "Entrar no canal")) +
    CX(TT("Como vai ser") + LS(como.map((c, i) => `${i + 1}. ${c}`).join("<br>"))) +
    VS("Confia ao SENHOR as tuas obras, e teus pensamentos serão estabelecidos.", "Provérbios 16:3"), sair, "entrou na Turma 1");
  return { assunto, txt, html };
}
function fim(sair) {
  const assunto = "Você chegou ao fim dos 30 dias";
  const rec = SEM.map((x, i) => [x.f, x.pr, ["o diagnóstico e os seus 3 princípios", "o que começar, manter e parar", "o seu Desafio", "o seu 2027 em 1 página"][i]]);
  const fe = ["Responda a pesquisa (2 minutos). A sua resposta ajuda a próxima turma e o livro.", "Veja o seu resumo: o antes e o depois dos 4 pilares.", "Baixe a sua carta de conclusão."];
  const txt = `Olá!

Você chegou ao fim da Turma 1. Obrigado por caminhar conosco nestes 30 dias.

O que você passou:
${rec.map((r, i) => `${i + 1}. ${r[0]} · ${r[1]} · ${r[2]}.`).join("\n")}

Para fechar, no app:
${fe.map((t, i) => `${i + 1}. ${t}`).join("\n")}

Abrir o fechamento no app: ${APPT}

O LIVRO · Governança Existencial · Princípios de Alta Performance
Em produção, previsão: 2027. Tudo o que você viveu nestes 30 dias vem dele. Quem fez a Turma 1 fica sabendo primeiro, e das próximas turmas também.

"Esforça-te, e tem bom ânimo, e faze a obra; não temas, nem te apavores, porque o SENHOR Deus, meu Deus, há de ser contigo." (1 Crônicas 28:20, ARC)

Um pedido: conte a uma pessoa o que mudou para você nestes 30 dias.

Pra frente e pra cima!
Andre Ocana

Não quero mais receber: ${sair}`;
  const LS = (t) => `<p style="font-size:15px;line-height:1.75;margin:10px 0 0">${t}</p>`;
  const TT = (t) => `<p style="font-size:16px;line-height:1.5;margin:0"><b>${t}</b></p>`;
  const livro = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0 0;background:#14213d;border-radius:14px"><tr>
<td width="96" style="padding:16px 0 16px 16px;vertical-align:middle"><img src="https://governancaexistencial.com.br/img/livro-3d.png" width="88" alt="Capa conceito do livro Governança Existencial" style="display:block;width:88px;height:auto;border:0"></td>
<td style="padding:16px;vertical-align:middle;color:#f6f1e7"><p style="font-size:12px;letter-spacing:1px;margin:0;color:#d9b76a"><b>O LIVRO · EM PRODUÇÃO</b></p><p style="font-family:Georgia,serif;font-size:20px;line-height:1.25;margin:6px 0 0"><b>Governança Existencial</b></p><p style="font-size:13px;line-height:1.4;margin:2px 0 0;color:#d9b76a">Princípios de Alta Performance</p><p style="font-size:14px;line-height:1.5;margin:10px 0 0">Tudo o que você viveu nestes 30 dias vem dele. Quem fez a Turma 1 fica sabendo primeiro, e das próximas turmas também.</p></td></tr></table>`;
  const html = casca("TURMA 1 · FECHAMENTO", "Você chegou ao fim dos 30 dias",
    P("Obrigado por caminhar conosco nestes 30 dias.") +
    CX(TT("O que você passou") + LS(rec.map((r, i) => `${i + 1}. <b>${r[0]}</b> · ${r[1]} · ${r[2]}.`).join("<br>"))) +
    CX(TT("Para fechar, no app:") + LS(fe.map((t, i) => `${i + 1}. ${t}`).join("<br>")) + BT(APPT, "Abrir o fechamento no app")) +
    livro +
    VS("Esforça-te, e tem bom ânimo, e faze a obra; não temas, nem te apavores, porque o SENHOR Deus, meu Deus, há de ser contigo.", "1 Crônicas 28:20") +
    P("Um pedido: <b>conte a uma pessoa</b> o que mudou para você nestes 30 dias."), sair, "entrou na Turma 1");
  return { assunto, txt, html };
}
export const TURMA_MAILS = { vespera, s1: (x) => semana(1, x), s2: (x) => semana(2, x), s3: (x) => semana(3, x), s4: (x) => semana(4, x), fim };

const CAMP = { ano, turma14, ...TURMA_MAILS };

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
