# Regras para quem mexe neste repositório (site)

1. O `main` do GitHub é a versão oficial. Antes de editar ou publicar: `git pull`.
2. Nunca copie `ge-site/index.html` (ou outra cópia) por cima deste `index.html` sem antes trazer para a sua cópia as mudanças que já estão no `main`. Compare com `git diff` antes.
3. Toda mudança feita direto aqui entra no registro abaixo.
4. Netlify cobra crédito por publicação: commits só de documentação levam `[skip netlify]` na mensagem.

## Registro de mudanças feitas direto no main

- 30/11/2026 · c5b8870 (pedido do André): seção "Como funciona", passo 1 trocado de "Envie a fatura" para **"Marque o que você paga"** / "Toque nos serviços que você assina, sem enviar nada. Se quiser, envie a fatura do cartão para achar o que esqueceu. Sem senha de banco."
- 30/11/2026 · publicação pelo chat principal: contador só registra "site" quando a página aparece na tela (ignora o pré-carregamento do Instagram); seção "Quem somos" na ordem Visão → Missão → Valores. Fonte: ge-site/index.html.
- 01/12/2026 · chat principal: favicon.ico, apple-touch-icon.png, apple-touch-icon-precomposed.png e robots.txt na raiz (reduzir requisições com falha). Sem mudança no index.html. Entram no ar na próxima publicação do site.
