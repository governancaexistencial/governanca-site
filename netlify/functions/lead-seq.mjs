// Todo dia às 09h (Brasília): e-mails dos dias 1, 3 e 5 para quem entrou na lista do livro com e-mail.
// Lista e controle no app (kit.mjs ?leads=1, Netlify Blobs "leads"). Quem já comprou o planner não recebe os dias 3 e 5.
import { smtpSend } from "./submission-created.mjs";
import { LEADMAILS } from "../lib/leadmails.mjs";
export const config = { schedule: "0 12 * * *" };
const FROM = "contatogovernancaexistencial@gmail.com";
const KIT = "https://essencial.governancaexistencial.com.br/.netlify/functions/kit";
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
export default async () => {
  const k = process.env.KIT_LISTA_CHAVE || ""; if (!k) return;
  const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  let lista = [];
  try { const r = await fetch(KIT + "?leads=1", { headers: { "x-lista": k } }); if (r.ok) lista = (await r.json()).lista || []; } catch (e) { console.log("leads", e.message); return; }
  for (const it of lista.slice(0, 60)) {
    const m = LEADMAILS[it.s]; if (!m) continue;
    const text = m[1] + `\n\nGovernança Existencial · governancaexistencial.com.br · Instagram @governancaexistencial\nVocê recebe este e-mail porque entrou na lista do livro. Para não receber mais: ${it.sair}`;
    const data = [`From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`, `To: <${it.email}>`, `Subject: =?UTF-8?B?${b64(m[0])}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <ld${Date.now().toString(36)}${it.s}@governancaexistencial.com.br>`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(text)), ""].join("\r\n");
    try { await smtpSend({ user: FROM, pass, to: it.email, data }); await fetch(KIT + "?leadok=" + it.k + "&s=" + it.s, { headers: { "x-lista": k } }); }
    catch (e) { console.log("falha lead", it.s, e.message); }
  }
};
