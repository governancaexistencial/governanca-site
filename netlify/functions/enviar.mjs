// Envio de e-mails aprovados pelo André, pela conta da Governança Existencial (chat principal).
// POST JSON {to, subject, text} com o cabeçalho x-chave. Só o hash da chave fica no código; a chave fica fora do repositório.
import crypto from "node:crypto";
import { smtpSend } from "./submission-created.mjs";

const FROM = "contatogovernancaexistencial@gmail.com";
const HASH = "0be2f3d3721aab80d1404b8aab0eec0e06b2760ae67064d0a437dffa8ae31ff3";
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s) => s.replace(/.{1,76}/g, "$&\r\n");
const ok = (k) => { const h = crypto.createHash("sha256").update(String(k || "")).digest(); return crypto.timingSafeEqual(h, Buffer.from(HASH, "hex")); };

export default async (req) => {
  if (req.method !== "POST" || !ok(req.headers.get("x-chave"))) return new Response("não autorizado", { status: 403 });
  let m; try { m = await req.json(); } catch { return new Response("json inválido", { status: 400 }); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.to || "") || !m.subject || !m.text || m.text.length > 8000) return new Response("dados inválidos", { status: 400 });
  const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  const id = "en" + Date.now().toString(36);
  const data = [`From: =?UTF-8?B?${b64("Andre Ocana · Governança Existencial")}?= <${FROM}>`, `To: <${m.to}>`, `Subject: =?UTF-8?B?${b64(m.subject)}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <${id}@governancaexistencial.com.br>`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(m.text)), ""].join("\r\n");
  try { await smtpSend({ user: FROM, pass, to: m.to, data }); return new Response("enviado"); }
  catch (e) { console.log("falha envio", e.message); return new Response("falha: " + e.message, { status: 502 }); }
};
