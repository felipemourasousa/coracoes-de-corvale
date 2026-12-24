# HANDOFF — Corações de Corvale

Atualizado em 2026-12-24. Na `main` e no ar: Episódio 02, abas Mapa e Bestiário, auditoria de design, diário sem quadro, correção do arrasto no celular (PR #4) e as rodadas 1 e 2 abaixo (PR #5). A rodada 3 (PR #6) está na `main` e no ar. Branches já mescladas foram apagadas.

**Próximo passo:** Episódio 03 (ver o fim deste arquivo). Rodada 2 encerrada, sem item em aberto.

## Rodada de 24/12/2026: diário, mapa, Mundo e Campanha (o que valer aqui substitui o texto mais antigo deste arquivo)

- [x] **Diário e livro de Personagens:** virada de 1500 para 1200 ms; canto que levanta com o mouse na metade da velocidade, sem saltar até o mouse (`suavizarCanto()` em `src/main.ts`, que usa métodos privados da `page-flip` 2.0.7).
- [x] **Mapa:** sem Cenas e sem losangos numerados; a rota tracejada ficou. Oito locais com pin (`asset-54`), descrição e link por capítulo. O capítulo 2 (riacho) não tem local.
- [x] **Mundo:** os mesmos oito lugares, com descrição física e uma frase por episódio. Saíram riacho, lareira, mata e névoa e "O que o vale conta". Campo e estrada de cevada viraram "Campos de Cevada".
- [x] **Campanha:** arte de fundo, resumo curto com gancho (os dois aprovados pelo Felipe), sem tags e sem botão.
- [x] Felipe conferir os textos do Mundo, a posição dos pins (a da Senhora Dolorosa é aproximada) e a sensação do canto da folha.

Fontes das descrições: casa dos Tubroot e árvores da seiva vêm da narração do Teuri (colada pelo Felipe em 24/12/2026); Campos de Cevada, Casa da Rosamund e Senhora Dolorosa, da crônica; Corvale, da crônica mais o Cap. I do livro (trinta casas, pomares, corvos); pântanos e Travessia do Sul, só do Cap. I.

## Rodada 2 de 24/12/2026: pedidos do Felipe

Merge feito em 24/12/2026 (PR #5). Site local: `npm run dev -- --port 5199 --strictPort`; se a porta estiver ocupada, pode ser o servidor da sessão anterior ainda no ar. O Felipe aprovou o visual novo dos cards da Campanha.

- [x] **1. Diário: dois cliques passam as folhas até o capítulo vizinho.** Regra em `inicioDoCapituloVizinho()` (`src/paginas.ts`, com teste); passagem em `ligarDoisCliques()` e `passarFolha()` (`src/main.ts`), 400 ms por folha (`TEMPO_PASSAGEM_MS`). No meio do capítulo 1, para trás volta à página 1; no último, para a frente só vira a folha. Com movimento reduzido, salta direto. Vale também com dois toques (pedido do Felipe). Conferido com mouse e com toque emulado de celular e tablet; falta conferir num aparelho real.
- [x] **2. Mapa: pin novo** (`asset-55`, ponta a 11,4% da esquerda). Não visitado no mesmo vermelho, mais pálido e translúcido (`.map-pin.citado`), como o Felipe pediu. O `asset-54` ficou sem uso; não foi apagado.
- [x] **3. Mundo: visual aprovado pelo Felipe**, sem o selo. Commit `2839c62`; para voltar, `git revert 2839c62`. Contraste mínimo 8,5:1 de 320 a 1366px.
- [x] **4. NPCs: arte do Beaks** (`asset-56` card, `asset-57` rosto) **e do Liafail Mackross** (`asset-58` e `asset-59`) no card, no grafo e no mapa. Originais em `docs/_retratos/*-original.webp` (fora do Git). Os textos das fichas não mudaram.

- [x] **5. Personagens sem botões e livro maior** (pedido de 24/12/2026). Saíram as abas e os botões de folha; estes só aparecem com foco de teclado, como no diário. Dois cliques ou toques vão ao herói vizinho (`PAGINA_DO_HEROI`). Arte na largura toda da folha.
- [x] **6. Folhas dos heróis reorganizadas** (pedido dele): arte; ficha com história e "O que procura"; depois uma página por episódio (`episodios` em `personagens.ts`). Letra em `cqw`: ficha 3,6, episódios 3,9. Texto cabe de 320 a 1920px; em 320px a ficha fica com 11,7px, abaixo do piso de 12,5px.
- [x] Itens do Episódio 01 dos três heróis aprovados pelo Felipe, escritos a partir da crônica. As notas de mão antigas não mudaram.

Respondido em 24/12/2026: o Felipe manteve os textos do Mundo, a posição dos pins (a da Senhora Dolorosa segue aproximada até a mesa chegar lá), o canto da folha e as fichas do Beaks e do Liafail. Só mudou a descrição dos pântanos do sul, encurtada para tirar detalhes que a mesa ainda não viu.

Vídeo na abertura da Home: feito e deixado de lado (o original só existe em 720p). A Home fica com a imagem estática; a implementação está na branch local `feat/video-abertura-home`.

## Rodada 3 de 24/12/2026: botões do mapa do mesmo tamanho (PR #6)

- [x] **Lista de Locais, NPCs e Bestiário** (`.map-list` em `src/style.css`): grade de colunas iguais, 3 por linha com o painel a partir de 480px e 2 abaixo disso. Acima de 5 linhas, a lista rola dentro dela. Item novo em `src/data/` entra na grade sem mexer no CSS.
- [x] **Botões dentro do quadro** (`.map-actions`): um por linha, todos do tamanho do maior.
- [x] Medido de 320 a 1920px e com 32 botões simulados. Regra registrada no `DESIGN.md`.
- Limite conhecido: quando a lista passar a rolar, o mouse sobre um pino marca o botão, mas não rola a lista até ele. Hoje tudo cabe.
- `npm run lint` acusa erros em scripts temporários de `.playwright-mcp/` (fora do Git). Para checar só o projeto: `npx eslint . --ignore-pattern ".playwright-mcp/**"`.

## Estado atual

- Projeto Vite + TypeScript. Site publicado pelo GitHub Pages a cada push na `main` (ver README). Sete áreas: Início, Personagens (livro StPageFlip), Campanha (timeline + diário em overlay), Mapa (pontos de `src/data/mapa.ts`), Mundo (lugares), NPCs (cards com painel de background e grafo de vínculos), Bestiário (carta que vira).
- **Episódio 01:** capítulos 1–4, páginas 1–22. Crônica trocada pela versão revisada pelo Felipe (PR #2).
- **Episódio 02 ("Quando a paz dos vales quebrou", jogado em 18/12/2026):** capítulos **5–8**, páginas **23–46** (12 aberturas). Numeração de capítulos e páginas contínua, sem reset (o Ep. 03 começa no capítulo 9). Fim do episódio: o grupo na estrada de volta a Corvale, com a decisão em aberto entre seguir os rastros da criatura ou fazer o ritual na borda do pântano.
- **Campanha:** a linha da timeline liga todos os episódios (calculada em `src/main.ts`). O quadro inteiro do episódio abre o diário na primeira página dele. O resumo do card é escrito a partir do texto aprovado dos capítulos (regra no README, passo 3 de "Episódio novo").
- **Personagens:** 1ª abertura com a arte e a ficha (tags, história, o que procura); depois uma página por episódio, montada de `episodios` em `src/data/personagens.ts` por `heroSpreads()` (`src/main.ts`). Com número ímpar de episódios, a última página fica em branco.
- **Sinal da fogueira de folhas verdes:** quem combinou com Beaks foi a Althea (corrigido na crônica do cap. 6, no card/grafo do Beaks e nas notas dos heróis).
- **Virada de página:** a sombra do vinco central some enquanto a folha vira (classe `is-flipping`), para a folha não ficar por baixo dela.
- **NPCs (7 cards; a criatura foi para o Bestiário):** Rosamund (antes Rosa), Jade, Lance Tubroot, Willow, A criatura da cevada, Beaks, Aleonora e Liafail Mackross. A criatura usa o nome oficial, Waken Sentry (decisão do Felipe em 23/12/2026). Sem placeholder de "novos rostos".
- **Mundo:** lugares visitados no Ep. 02 (campo de cevada, vila de Corvale, lareira da cidade, cabana de Rosamund), três lugares citados e não visitados (pântanos do sul, Senhora Dolorosa, Travessia do Sul) e a história de Gwyrdolin no card "O que o vale conta". O mapa saiu para a aba Mapa (marcador 3 na cabana de Rosamund, rota de ida e volta do Ep. 02).
- Conteúdo em `src/data/` (episodios, personagens, npcs, lugares); `src/main.ts` é só lógica. Assets em `public/assets/` como `asset-NN`.
- Arte nova: `asset-39`/`41` (Rosamund, card e rosto), `asset-40`/`42` (Aleonora), `asset-43`/`44` (criatura). A Jade está sem imagem por enquanto (a que estava no card era da Willow).
- Verificação das revisões (PR #2): `tsc --noEmit` limpo; virada testada no navegador no desktop (botões até a contracapa e volta, cliques repetidos, arrasto e teclado) nos dois livros. Lint, format e build não foram rodados de novo nessa rodada.

## Aba Mapa e aba Bestiário (publicadas em 24/12/2026)

O projeto não tem pasta `openspec/`, então a lista de tarefas é esta. Termos em `GLOSSARY.md`.

### Decisões

- **Menu:** Início, Personagens, Campanha, Mapa, Mundo, NPCs, Bestiário. No celular o menu desliza para o lado, com a área atual sempre visível (corrige também o corte em 320px).
- **Mapa:** sai de Mundo, que fica só com lugares e histórias. Três pontos, sem ponto 4: o campo de cevada entra no ponto 1, "Corvale e arredores". Passar o mouse mostra resumo e NPCs do trecho; clicar ou tocar fixa o quadro, com um botão por capítulo que abre o diário na página certa. Os NPCs aparecem em etiquetas com formato de folha, redesenhado a partir das Tracking Cards. O "Ampliar" continua; pontos clicáveis só no mapa da aba.
- **Bestiário:** só criaturas não humanas que a mesa encontrou. Pessoas hostis ficam em NPCs; bichos aliados, com os heróis. Nasce com uma carta, e a criatura sai de NPCs.
- **Carta:** proporção de carta Pokémon (5:7). Frente só com a arte e o fundo originais, sem texto, cortada logo abaixo da fumaça (cerca de 636×890 a partir do topo). Verso com o pergaminho oficial, faixa de título, divisórias e tags destacadas, preenchido com o que a mesa viu; rodapé "© 2026 Son of Oak Game Studio". Fontes do site (Texturina e Labrada), nunca as do PDF. Zoom ao passar o mouse, giro no clique e outro giro para voltar.
- **Botão no verso** abre o painel atual, com background e grafo.
- **Nome e spoiler:** a carta usa o nome oficial, **Waken Sentry**. Continuam fora a True Nature e tudo do verso oficial (Limits, Threats), que é informação do mestre. Não citar para o Felipe nada das outras cartas do Twilight Deck.

### Material

Imagens limpas em `docs/_carta-waken-sentry/` (`frente.png` e `verso.png`, 636×1612, fora do Git). Converter para WebP qualidade ~90 em `public/assets/`. Não publicar o PDF nem prints dele com nome de comprador.

### Tarefas

- [x] Navegação, menu deslizante no celular e menu compacto entre 821 e 1150px.
- [x] Diário abre direto no capítulo.
- [x] Mapa com pontos, quadro do trecho e teste de capítulos/NPCs.
- [x] Bestiário com a carta (`asset-52` frente, `asset-53` verso) e nome Waken Sentry.
- [x] README e DESIGN.md.
- [x] `npm test`, type-check, lint e format nos arquivos do projeto, build e conferência em 320, 375, 821, 1000 e 1280px.
- [x] Felipe aprovou os três resumos das cenas, a introdução da aba Mapa e o verso da carta (23/12/2026).

### Aba Mapa nova e nome na carta (feito em 23/12/2026, aguardando o Felipe ver)

Mapa solto à esquerda (~70%), sem botão nem janela de ampliar; quadro à direita que acompanha a rolagem, com seletor Cenas / Locais / NPCs / Bestiário (Cenas é a jornada numerada; Locais são os três lugares físicos, com texto do Mundo); tokens de NPC abrem a janela do NPC, o da criatura leva à carta, e a carta tem "Ver no mapa". "Waken Sentry" também na frente da carta. Posição dos tokens: campo `tokens` em `src/data/mapa.ts`. Não há versão maior da arte do mapa no PDF: em 1920px ela é ampliada cerca de 10%.

A emenda da frente da carta (topo da arte + moldura original) é gerada de `docs/_carta-waken-sentry/frente.png`: 636×890, com os últimos 150px da original colados no pé e 60px de esfumado.

## Decisões que não reabrir sem o Felipe pedir

Sem cards gooey, sem "Fios em aberto" (volta como quadro de missões quando as missões estiverem concretas), sem placeholder de episódio futuro, sem "Momentos marcantes", sem filtros na Campanha, sem imagem repetida em continuação de capítulo, sem personagens coloridos dentro dos livros, sem line art nos cards da Home. NPC sem arte usa medalhão de inicial, nunca imagem aleatória. Grafias: Uller, Rudolph, Althea, Kelvis, Willow, Rosamund (Rosa), Beaks, Aleonora, Liafail Mackross, Gwyrdolin, Senhora Dolorosa, Tubroot, Corvale. Carol joga com Althea, Sérgio com Kelvis, Felipe com Uller, Teuri narra. Não existe César na mesa.

**Caderno de couro (template de caderno aberto + capa de couro com baixo-relevo):** testado em prévia e abandonado pelo Felipe em 2026-12-21 por dar trabalho demais. O livro segue com o caderno antigo. Não retomar sem ele pedir.

## Pendências

- **Celular:** Mapa, Bestiário e menu conferidos em 320 e 375px (sem toque real). Ainda não conferidos em tela pequena: cards de NPC, grafos, cards de lugar e páginas extras dos personagens.
- **Imagens reaproveitadas** nos cards do Mundo, por falta de arte: casa dos Tubroot (arte de vila, sem pomar nem celeiro), árvores da seiva (arte de lago) e Travessia do Sul (arte da antiga "cidade de destino").
- **Arte da criatura:** na imagem ela segura uma lança; a crônica fala em espada.
- **Imagens guardadas sem uso:** `asset-43` (card antigo da criatura) e `asset-45` a `asset-51` (8 imagens em WebP). Tudo em `public/assets/` é publicado no build; se alguma for de aventura além do que a mesa jogou (páginas 308–420), mover para fora de `public/`. A `asset-45` é a arte completa da Rosamund, da qual saíram os recortes.
- Posições no mapa (marcador 3, casa dos Tubroot, criatura, cabana de Rosamund) corrigidas pelo Felipe em 23/12/2026. O mapa mostra "South Crossing" e "The Marshes" ao sul, mas não há marcadores deles nem confirmação de que sejam a Travessia do Sul e os pântanos do texto.
- Logo Dados Críticos em resolução maior (atual tem 160px e pode ficar suave nas capas).
- URL do canal Dados Críticos no YouTube para ligar o convite de acompanhar.
- **Livro no notebook (1366×768):** o pé do livro dos personagens fica abaixo da dobra (o piso de 720px do `--hero-w` força rolagem). Já era assim.
- **Arrasto com o mouse em folha única (janela estreita no PC):** a folha só vira se o arrasto passar da borda da página. Comportamento da biblioteca, já existia.
- O resumo de cada card da timeline é escrito à mão no `index.html`; poderia vir de `episodios.ts` para não duplicar.

## Auditoria de design (feita em 23/12/2026; correções em três rodadas: navegação [feita], visual e texto [feita], letra pequena [2, feita])

As sete abas foram vistas em 1920, 1366, 375 e 320px; diário, livro, janela de NPC, carta, mapa e carrossel foram abertos em 1366 e 375. Celular emulado no Chromium, sem toque real. Servidor: `npm run dev -- --port 5199 --strictPort`. **Nunca a porta 5173.**

Prioridade, da maior para a menor:

- [x] 1. **Home não leva à crônica.** "Descer aos Vales" só rola a página; não há botão para o episódio mais recente, nem no fecho que fala do diário. **Feito:** botão "Ler o Episódio NN" na Home e no fecho (número vem de `episodios.ts`).
- [x] 2. **Letra pequena.** Ficha dos heróis e verso da carta abaixo do piso. **Feito (rodada 3):** fichas com 12,5px no celular e 13px em 1366, usando a folha que estava em branco; carta de 400px no desktop (14px) e sem a margem lateral até 820px (12,5px). Em 320px a carta continua mais alta que 5:7.
- [x] 3. **Título da Home apagado no celular.** Contraste mediano 1,9:1 em 375 e 1,5:1 em 320, já contando a sombra (mínimo 3:1). **Feito:** véu atrás do título até 820px; mediana 4,7:1 em 375 e 4,6:1 em 320 (5% piores: 3,9 e 3,4).
- [x] 4. **Mapa no celular: ao tocar num ponto diferente, o primeiro toque falha.** O `mouseenter` redesenha o quadro, a altura muda, o mapa desloca e o clique cai fora do pino. No segundo toque a tela rola, mas o quadro para embaixo do cabeçalho (falta `scroll-margin-top`). O `focus` também chama `mostrarItem` antes do clique: a confirmar na correção se precisa do mesmo ajuste. Ver `ligarItem()` em `src/main.ts`. **Feito:** toque não espia mais o quadro antes do clique.
- [x] 5. **O mapa abre sem nenhum ponto à vista** (pontos a ~1230–1320px numa janela de 768). Trocar o filtro não rola até eles, e o botão da Cena 1 não aparece marcado com a Cena 1 aberta. **Feito:** trocar o filtro rola até os pontos (ao abrir a aba, fica no topo) e o botão marcado acompanha o quadro.
- [x] 6. **Nomes que enganam.** As folhas de NPC no quadro do mapa parecem botões e não são. As tags de NPC da Campanha só abrem o topo da aba NPCs, sem ir à pessoa ("Rosa" nem aparece lá com esse nome). Correção: abrir a janela do NPC nos dois lugares. **Feito:** folhas do mapa e tags da Campanha abrem a janela do NPC.
- [x] 7. **Cabeças cortadas** nos cards de Rosamund e Aleonora em 375px. **Feito:** até 820px a caixa da arte cresce com a tela e o corte fica no rosto.
- [x] 8. **Setas do teclado no diário** só funcionam depois de focar o livro; ao abrir, o foco está em "Fechar". **Feito:** setas valem na janela toda do diário.

- [x] Menores **(feito na rodada 2):** card do Beaks (sinal com a Althea); frase da comitiva na Home; "O que o vale conta" em colunas; link "Background e vínculos" (os estilos de hover e pressionado valiam o tempo todo no desktop, agora o link em repouso é verde escuro sem sublinhado); crédito da Son of Oak com 12px e cor mais escura; botões do livro centralizados; cards laterais do carrossel dizem "Trazer ao centro".

Não testado: toque real, leitor de tela, Safari, Firefox, zoom de 200% e contraste dos selos do Mundo.

## Depois do PR #4

1. O Felipe conferir a aba Mapa (filtros Cenas / Locais / NPCs / Bestiário). Se contar como é a casa dos Tubroot, trocar o texto do local (hoje vem do card do Mundo e fala mais de quem mora lá).
2. Aprovados pelo Felipe em 23/12/2026: os três resumos das cenas, a frase da introdução da aba Mapa e o verso da carta.
3. Textos e visual da rodada 2 (frase da comitiva e "Trazer ao centro") aprovados pelo Felipe em 23/12/2026.
4. Rodada 3 (letra das fichas e do verso da carta) feita em 23/12/2026; o Felipe aprovou o plano, falta conferir o resultado.
5. Diário sem quadro nem barra, ocupando a janela, com cabeçalho em cada folha e × no canto (24/12/2026): o Felipe aprovou o plano, falta conferir o resultado.
6. Revisão final feita em 24/12/2026: testes, lint, build e as sete abas conferidos no build com a base do GitHub Pages, sem erro de carregamento; nenhum texto cortado no diário nem nas fichas, de 320 a 1920px.
7. Arrasto no celular (folha única) virava ao contrário: corrigido em 24/12/2026, a pedido do Felipe. A `page-flip` escolhia o sentido por onde o dedo estava após 250ms; agora o `FlipBook` trata o arrasto em folha única e a regra fica em `src/arrasto.ts`, com teste. A folha vira ao soltar o dedo, sem acompanhar o movimento. Conferido nos dois livros com toque emulado (arrasto, toque simples, rolagem vertical e pinça); falta toque real.
8. PR #4 com merge e publicação feitos em 24/12/2026. Falta conferir o arrasto num celular real.

Depois, na sessão do Episódio 03: seguir o README ("Episódio novo"), com crônica aprovada capítulo a capítulo antes de subir. O Ep. 03 começa na página 47 e no capítulo 9.
