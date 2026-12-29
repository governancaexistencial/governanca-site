// A cada 10 minutos: quem comprou o planner Governe sua Vida recebe na hora o e-mail "Seu planner chegou", com os links de download.
// A lista vem do app (kit.mjs ?novas=1, compras aprovadas nos últimos 3 dias) e o envio é marcado lá (?bvok=). Chave: KIT_LISTA_CHAVE.
import { smtpSend } from "./submission-created.mjs";
export const config = { schedule: "*/10 * * * *" };
const FROM = "contatogovernancaexistencial@gmail.com";
const APP = "https://essencial.governancaexistencial.com.br";
const KIT = APP + "/.netlify/functions/kit";
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
export const texto = (pid) => `Que bom ter você com a gente. Seu planner Governe sua Vida já está liberado.

Para baixar:
• Frente e verso (recomendado): ${KIT}?baixar=1&v=fv&payment_id=${pid}
• Só frente: ${KIT}?baixar=1&payment_id=${pid}

O app que anda junto com o planner (liberado por 1 ano):
Abra no celular, com um toque: ${APP}/app/?convite=GOVERNE27&o=pl
Lá você marca as tarefas do dia nos 4 pilares, faz o diagnóstico e acompanha o Desafio Investir. Se pedir um cupom, use GOVERNE27.

Como começar:
1. Imprima com calma. Se não tiver impressora, use um caderno comum.
2. Separe cerca de 45 minutos por semana. No dia a dia, 2 minutos bastam.
3. O e-mail da Semana 1 chega na próxima manhã, às 8h. Depois, um por semana, durante 12 semanas.

Guarde este e-mail: os links funcionam sempre que você precisar baixar de novo.
Precisa de ajuda? É só responder este e-mail.

Pra frente e pra cima!

Andre Ocana · Governança Existencial
governancaexistencial.com.br · Instagram @governancaexistencial`;
export default async () => {
  const k = process.env.KIT_LISTA_CHAVE || ""; if (!k) return;
  const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  let lista = [];
  try { const r = await fetch(KIT + "?novas=1", { headers: { "x-lista": k } }); if (r.ok) lista = (await r.json()).lista || []; } catch (e) { console.log("lista", e.message); return; }
  for (const it of lista.slice(0, 20)) {
    const data = [`From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`, `To: <${it.email}>`, `Subject: =?UTF-8?B?${b64("Seu planner Governe sua Vida chegou 📘")}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <bv${Date.now().toString(36)}${it.pid}@governancaexistencial.com.br>`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(texto(it.pid))), ""].join("\r\n");
    try { await smtpSend({ user: FROM, pass, to: it.email, data }); await fetch(KIT + "?bvok=" + it.pid, { headers: { "x-lista": k } }); }
    catch (e) { console.log("falha", it.pid, e.message); }
  }
};
