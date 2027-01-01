// Sequência da lista do livro: dias 1, 3 e 5 depois do cadastro com e-mail (aprovada pelo André em 28/12/2026).
// 29/12/2026 (pedido do André: "jornada mais simples possível"): e-mails em HTML com 1 botão e 1 pedido cada;
// até 19/01/2027 o dia 3 leva à Turma 1 (grátis); depois volta ao planner.
const B = "https://essencial.governancaexistencial.com.br/kit/";
export const TURMA_ATE = "2027-01-19";
const GUIA = "https://governancaexistencial.com.br/guia";
const TURMA = (o) => `${B}turma.html?o=${o}`;
const PL = (o) => `${B}planner.html?o=${o}`;

// cada e-mail: [assunto, blocos] · bloco: string = parágrafo; {b:[href,texto]} = botão; {q:texto} = citação
export const LEADMAILS = {
  1: ["Por que eu estou escrevendo este livro", [
    "Olá! Aqui é o Andre Ocana.",
    "Ontem você entrou na lista do livro da Governança Existencial. Quero te contar em poucas linhas de onde ele vem.",
    "Em 30 anos de varejo, saí da base e construí uma carreira até a diretoria. No caminho, vi muita gente chegar longe e perder o que mais importava: a saúde, a família, a paz com Deus.",
    "O livro nasce de uma pergunta: dá para crescer sem pagar esse preço? Eu acredito que dá, cuidando dos 4 pilares (Deus, Saúde, Família e Trabalho) com a mesma seriedade com que se cuida de uma empresa.",
    "Comece pelo Guia 2027: 20 perguntas, uns 10 minutos, e você descobre qual pilar pede cuidado primeiro.",
    { b: [GUIA, "Abrir o Guia 2027"] },
    "Daqui a 2 dias eu te conto o que fazer com o resultado.",
  ]],
  3: ["O seu pilar mais fraco não é um defeito", [
    "Olá! Aqui é o Andre.",
    "O número mais baixo do Guia 2027 não é derrota: é o lugar exato por onde começar. O erro mais comum é querer mudar tudo de uma vez e desistir na segunda semana.",
    "O caminho que funciona é outro: 1 princípio e 1 ação simples em cada pilar, toda semana, sem fazer sozinho.",
    "É isso que vamos viver na <b>Turma 1 · 30 dias para governar sua vida</b>. É grátis, 100% online e começa na <b>terça, 19/01</b>. Você entra com um toque.",
    { b: [TURMA("em3"), "Entrar na Turma 1 grátis"] },
  ]],
  "3p": ["O seu pilar mais fraco não é um defeito", [
    "Olá! Aqui é o Andre.",
    "O número mais baixo do Guia 2027 não é derrota: é o lugar exato por onde começar. O erro mais comum é querer mudar tudo de uma vez e desistir na segunda semana.",
    "O caminho que funciona é outro: escolha 1 pilar e 1 ação por semana.",
    "Foi para isso que eu montei o planner Governe sua Vida: 90 dias, uma folha por semana e um e-mail meu toda semana para você não parar no caminho. Por R$\u00a019,90.",
    { b: [PL("em3"), "Conhecer o planner"] },
    "Se preferir seguir só com o Guia, tudo bem também. O importante é começar.",
  ]],
  5: ["Preço de lançamento para as 50 primeiras pessoas", [
    "Olá! Aqui é o Andre.",
    "O planner Governe sua Vida sai por R$\u00a019,90 só para as 50 primeiras pessoas. Depois passa a R$\u00a029,90.",
    "São 90 dias para colocar os 4 pilares em ordem, no papel, com um e-mail meu toda semana e o app completo liberado por 1 ano. Você recebe na hora e tem 7 dias para pedir o dinheiro de volta, sem perguntas.",
    { b: [PL("em5"), "Quero o planner · R$\u00a019,90"] },
    { q: "\"Os pensamentos do diligente tendem só à abundância.\" (Provérbios 21:5 · ARC)" },
  ]],
};

// Janeiro/2027: planner + app grátis, com e-mail (pedido do André em 01/01/2027). Em fevereiro volta o texto do preço.
const JAN5 = ["Em janeiro, o planner é presente", [
  "Olá! Aqui é o Andre.",
  "Em janeiro, o planner Governe sua Vida e o app completo saem de graça. É o meu jeito de começar 2027 junto com você.",
  "São 90 dias para colocar os 4 pilares em ordem, no papel e no celular. Você coloca o seu e-mail na página e baixa na hora.",
  { b: [PL("em5"), "Quero o planner grátis"] },
  { q: "\"Os pensamentos do diligente tendem só à abundância.\" (Provérbios 21:5 · ARC)" },
]];
export function escolher(s, hoje = new Date()) {
  if (String(s) === "5" && hoje.toISOString().slice(0, 10) < "2027-02-01") return JAN5;
  if (String(s) === "3" && hoje.toISOString().slice(0, 10) >= TURMA_ATE) return LEADMAILS["3p"];
  return LEADMAILS[s];
}

const BT = (href, t) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0 4px"><tr><td align="center" style="border-radius:10px;background:#14213d"><a href="${href}" style="display:block;padding:14px 10px;font-size:16px;font-weight:bold;text-decoration:none;white-space:nowrap;color:#f6f1e7">${t}</a></td></tr></table>`;
const tira = (s) => s.replace(/<[^>]+>/g, "");

export function montar([assunto, blocos], sair) {
  const txt = blocos.map((b) => typeof b === "string" ? tira(b) : b.b ? `${b.b[1]}: ${b.b[0]}` : tira(b.q)).join("\n\n")
    + `\n\nPra frente e pra cima!\nAndre\n\nGovernança Existencial · governancaexistencial.com.br · Instagram @governancaexistencial\nVocê recebe este e-mail porque entrou na lista do livro. Para não receber mais: ${sair}`;
  const corpo = blocos.map((b) => typeof b === "string" ? `<p style="font-size:16px;line-height:1.6;margin:0 0 14px">${b}</p>` : b.b ? BT(b.b[0], b.b[1]) : `<p style="font-family:Georgia,serif;font-style:italic;font-size:15px;line-height:1.6;color:#5a6274;margin:18px 0 14px">${b.q}</p>`).join("\n");
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<div style="max-width:560px;margin:0 auto;padding:28px 22px">
<div style="height:6px;background:#a8822f;border-radius:3px;margin-bottom:22px"></div>
${corpo}
<p style="font-size:16px;line-height:1.6;margin:18px 0 0"><b>Pra frente e pra cima!</b><br>Andre Ocana · Governança Existencial</p>
<p style="font-size:12px;line-height:1.5;color:#8a8f99;margin-top:26px">Você recebe este e-mail porque entrou na lista do livro. <a href="${sair}" style="color:#8a8f99">Não quero mais receber</a>.</p>
</div></body></html>`;
  return { assunto, txt, html };
}
