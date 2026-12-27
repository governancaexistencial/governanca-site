// Todo dia às 08h (Brasília): manda o e-mail da semana do Caderno da Base a quem comprou (12 semanas).
// A lista e o controle do que já foi enviado ficam no app (kit.mjs, Netlify Blobs). Chave compartilhada: KIT_LISTA_CHAVE.
import { smtpSend } from "./submission-created.mjs";
import { MAILS } from "../lib/kitmails.mjs";
export const config = { schedule: "0 11 * * *" };
const FROM = "contatogovernancaexistencial@gmail.com";
const KIT = "https://essencial.governancaexistencial.com.br/.netlify/functions/kit";
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
export default async () => {
  const k = process.env.KIT_LISTA_CHAVE || ""; if (!k) return;
  const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  let lista = [];
  try { const r = await fetch(KIT + "?semana=1", { headers: { "x-lista": k } }); if (r.ok) lista = (await r.json()).lista || []; } catch (e) { console.log("lista", e.message); return; }
  for (const it of lista.slice(0, 40)) {
    const m = MAILS[it.week - 1]; if (!m) continue;
    const text = m[1] + `\n\nAndre Ocana · Governança Existencial\ngovernancaexistencial.com.br · Instagram @governancaexistencial\n\nVocê recebe este e-mail porque comprou o Caderno da Base. Para não receber mais: ${it.sair}`;
    const data = [`From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`, `To: <${it.email}>`, `Subject: =?UTF-8?B?${b64("Caderno da Base · " + m[0])}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <cb${Date.now().toString(36)}${it.week}@governancaexistencial.com.br>`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(text)), ""].join("\r\n");
    try { await smtpSend({ user: FROM, pass, to: it.email, data }); await fetch(KIT + "?marcar=" + it.pid + "&w=" + it.week, { headers: { "x-lista": k } }); }
    catch (e) { console.log("falha", it.pid, e.message); }
  }
};
