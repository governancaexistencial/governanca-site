# Regras para quem mexe neste repositório (site)

1. O `main` do GitHub é a versão oficial. Antes de editar ou publicar: `git pull`.
2. Nunca copie `ge-site/index.html` (ou outra cópia) por cima deste `index.html` sem antes trazer para a sua cópia as mudanças que já estão no `main`. Compare com `git diff` antes.
3. Toda mudança feita direto aqui entra no registro abaixo.
4. Netlify cobra crédito por publicação: commits só de documentação levam `[skip netlify]` na mensagem.

## Registro de mudanças feitas direto no main

- 30/11/2026 · c5b8870 (pedido do André): seção "Como funciona", passo 1 trocado de "Envie a fatura" para **"Marque o que você paga"** / "Toque nos serviços que você assina, sem enviar nada. Se quiser, envie a fatura do cartão para achar o que esqueceu. Sem senha de banco."
- 30/11/2026 · publicação pelo chat principal: contador só registra "site" quando a página aparece na tela (ignora o pré-carregamento do Instagram); seção "Quem somos" na ordem Visão → Missão → Valores. Fonte: ge-site/index.html.
- 01/12/2026 · chat principal: favicon.ico, apple-touch-icon.png, apple-touch-icon-precomposed.png e robots.txt na raiz (reduzir requisições com falha). Sem mudança no index.html. Entram no ar na próxima publicação do site.
- 02/12/2026 22h55 · bateria noturna (aprovado pelo André): privacidade.html com data 02/12/2026 e parágrafos "Comentário opcional no app" e "Microsoft Clarity (no app)"; esta publicação também coloca no ar favicon, ícones e robots.txt (commit 9880f72). Fonte: ge-site/privacidade-novo.html.
- 03/12/2026 10h00 · chat principal (aprovado pelo André): nova página imersao.html (lista de espera do Dia de Imersão e do livro, 1º tri/2027, formulário Netlify "lista-imersao" com aceite LGPD; notas de 1 a 10 por pilar opcionais); privacidade.html com o item "Na lista de espera da Imersão" e data 03/12/2026. Fontes: ge-site/imersao.html e ge-site/privacidade-novo.html.
- 03/12/2026 10h10 · chat principal (aprovado pelo André): imersao.html simplificada e voltada a Princípios de Alta Performance (título "Princípios de Alta Performance, vividos em 1 dia", 6 princípios, formulário: nome, WhatsApp, 4 notas por pilar, idade, lidera pessoas, formato, mensagem, aceite; caixas com a mesma altura); privacidade.html com os campos novos. Fontes: ge-site/imersao.html e ge-site/privacidade-novo.html.
- 04/12/2026 07h40 · chat principal (aprovado pelo André): imersao.html refeita: "Prosperar sem quebrar a base" (Governança Existencial · Princípios de Alta Performance), 3 passos (base, trabalho, prosperidade), botão "Tenho interesse" que abre o formulário curto (nome, WhatsApp, 4 notas opcionais, aceite); contadores anônimos imersao_v / imersao_int / imersao_ok (track.mjs do app); privacidade com data 04/12/2026 e campos novos. Fonte: ge-site/imersao.html.
- 04/12/2026 07h55 · chat principal (aprovado pelo André: "Aprovo tudo" / "pode subir"): site com o método no topo: hero "Em breve · Método de imersão / O segredo de chegar ao topo sem quebrar a base" com "Entrar na lista de espera"; seções Para quem é, Pilares, Jornada (sem selo do Essencial), Quem conduz, Lista de espera, Quem somos, Ferramentas (app Essencial, planos e FAQ embaixo); nav "Lista de espera"; imersao.html com selo "Método de imersão · em breve" e botões de lista de espera. Fontes: ge-site/index.html e ge-site/imersao.html.
- 04/12/2026 08h10 · chat principal (aprovado pelo André): imersao.html, números 1-2-3 centralizados no círculo (seletor `.s .n`, antes `.s span` tirava o display:flex). Fonte: ge-site/imersao.html.
