# HANDOFF — Corações de Corvale

Atualizado em 2026-12-23. Episódio 02 e as revisões da mesa já estão na `main`. Em andamento: branch local `feat/mapa-bestiario` (aba Mapa e aba Bestiário), com o plano aprovado e **nenhum código escrito ainda**.

## Estado atual

- Projeto Vite + TypeScript. Site publicado pelo GitHub Pages a cada push na `main` (ver README). Cinco áreas: Início, Personagens (livro StPageFlip), Campanha (timeline + diário em overlay), Mundo (lugares + mapa), NPCs (cards com painel de background e grafo de vínculos).
- **Episódio 01:** capítulos 1–4, páginas 1–22. Crônica trocada pela versão revisada pelo Felipe (PR #2).
- **Episódio 02 ("Quando a paz dos vales quebrou", jogado em 18/12/2026):** capítulos **5–8**, páginas **23–46** (12 aberturas). Numeração de capítulos e páginas contínua, sem reset (o Ep. 03 começa no capítulo 9). Fim do episódio: o grupo na estrada de volta a Corvale, com a decisão em aberto entre seguir os rastros da criatura ou fazer o ritual na borda do pântano.
- **Campanha:** a linha da timeline liga todos os episódios (calculada em `src/main.ts`). O quadro inteiro do episódio abre o diário na primeira página dele. O resumo do card é escrito a partir do texto aprovado dos capítulos (regra no README, passo 3 de "Episódio novo").
- **Personagens:** a arte de cada herói aparece uma vez só (1ª abertura: arte + ficha). A 2ª abertura tem "O que mudou no Episódio 02" à esquerda e uma página em branco à direita, à espera do Ep. 03. Montagem em `heroSpreads()` (`src/main.ts`); dados em `ep02` de `src/data/personagens.ts`. Episódio novo ainda pede mexer no código para ocupar a página em branco e criar as aberturas seguintes.
- **Sinal da fogueira de folhas verdes:** quem combinou com Beaks foi a Althea (corrigido na crônica do cap. 6, no card/grafo do Beaks e nas notas dos heróis).
- **Virada de página:** a sombra do vinco central some enquanto a folha vira (classe `is-flipping`), para a folha não ficar por baixo dela.
- **NPCs (8 cards):** Rosamund (antes Rosa), Jade, Lance Tubroot, Willow, A criatura da cevada, Beaks, Aleonora e Liafail Mackross. A criatura ainda aparece sem nome no site; em 23/12/2026 o Felipe decidiu usar o nome oficial, Waken Sentry (ver "Em andamento"). Sem placeholder de "novos rostos".
- **Mundo:** lugares visitados no Ep. 02 (campo de cevada, vila de Corvale, lareira da cidade, cabana de Rosamund), três lugares citados e não visitados (pântanos do sul, Senhora Dolorosa, Travessia do Sul) e a história de Gwyrdolin no card "O que o vale conta". Mapa com marcador 3 (cabana de Rosamund, a nordeste de Corvale) e rota de ida e volta do Ep. 02, no mapa da página e no ampliado.
- Conteúdo em `src/data/` (episodios, personagens, npcs, lugares); `src/main.ts` é só lógica. Assets em `public/assets/` como `asset-NN`.
- Arte nova: `asset-39`/`41` (Rosamund, card e rosto), `asset-40`/`42` (Aleonora), `asset-43`/`44` (criatura). A Jade está sem imagem por enquanto (a que estava no card era da Willow).
- Verificação das revisões (PR #2): `tsc --noEmit` limpo; virada testada no navegador no desktop (botões até a contracapa e volta, cliques repetidos, arrasto e teclado) nos dois livros. Lint, format e build não foram rodados de novo nessa rodada.

## Em andamento: aba Mapa e aba Bestiário (aprovado pelo Felipe em 23/12/2026)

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

- [ ] Navegação: `VIEWS`, botões e seções `view-mapa` e `view-bestiario`; menu deslizante no celular; conferir também 821–1100px, onde sete botões podem não caber.
- [ ] Diário: `openDiary` só conhece episódio. Guardar a página de cada capítulo (por `ch.n`) em `diarySpreads()`, ao lado de `PAGINA_DO_EPISODIO`.
- [ ] Mapa: hoje ele inteiro fica dentro de `<button id="map-open">` e o SVG é `aria-hidden`. Separar o "Ampliar" e pôr os pontos como botões irmãos, em % do viewBox 1200×1855.
- [ ] Teste: todo capítulo e NPC citado num ponto do mapa existe nos dados.
- [ ] Bestiário: manter a chave `criatura` em `NPC_DATA` (painel e grafos usam). "Relação com o grupo" e "Situação" só existem no card do `index.html`; levar para o verso antes de remover. Botão de girar e botão de background são irmãos, nunca um dentro do outro; face escondida com `inert`; zoom no elemento de fora e giro no de dentro; respeitar `prefers-reduced-motion`.
- [ ] Nome: trocar "A criatura da cevada" por Waken Sentry no título e nos rótulos dos grafos (`npcs.ts`) e tirar as frases que dizem que o nome não foi revelado (`npcs.ts`, `mystery`; `index.html`, "Situação"). A crônica aprovada fica como está.
- [ ] Textos com a skill redator-corvale: três resumos do mapa e o verso da carta. Conferir na crônica quais capítulos e NPCs cabem em cada ponto, sem forçar. **O Felipe aprova antes de subir.**
- [ ] README (áreas e passos de "Episódio novo"), DESIGN.md ("Áreas") e este arquivo.
- [ ] `npm test`, lint, format:check, build e conferência no computador e no celular.

## Decisões que não reabrir sem o Felipe pedir

Sem cards gooey, sem "Fios em aberto" (volta como quadro de missões quando as missões estiverem concretas), sem placeholder de episódio futuro, sem "Momentos marcantes", sem filtros na Campanha, sem imagem repetida em continuação de capítulo, sem personagens coloridos dentro dos livros, sem line art nos cards da Home. NPC sem arte usa medalhão de inicial, nunca imagem aleatória. Grafias: Uller, Rudolph, Althea, Kelvis, Willow, Rosamund (Rosa), Beaks, Aleonora, Liafail Mackross, Gwyrdolin, Senhora Dolorosa, Tubroot, Corvale. Carol joga com Althea, Sérgio com Kelvis, Felipe com Uller, Teuri narra. Não existe César na mesa.

**Caderno de couro (template de caderno aberto + capa de couro com baixo-relevo):** testado em prévia e abandonado pelo Felipe em 2026-12-21 por dar trabalho demais. O livro segue com o caderno antigo. Não retomar sem ele pedir.

## Pendências

- **Celular:** não foi conferido nada do Ep. 02 em tela pequena (cards de NPC, grafos, cards de lugar, mapa, páginas extras dos personagens). Sobra conhecida: menu cortado em 320px.
- **Imagens reaproveitadas** nos cards do Mundo, por falta de arte: campo de cevada (arte da estrada), vila de Corvale (arte da casa dos Tubroot) e Travessia do Sul (arte da antiga "cidade de destino").
- **Arte da criatura:** na imagem ela segura uma lança; a crônica fala em espada.
- **Imagens guardadas sem uso:** `asset-45` a `asset-51` (7 imagens em WebP). Tudo em `public/assets/` é publicado no build; se alguma for de aventura além do que a mesa jogou (páginas 308–420), mover para fora de `public/`. A `asset-45` é a arte completa da Rosamund, da qual saíram os recortes.
- Posição do marcador 3 no mapa foi escolhida a olho. O mapa mostra "South Crossing" e "The Marshes" ao sul, mas não há marcadores deles nem confirmação de que sejam a Travessia do Sul e os pântanos do texto.
- Logo Dados Críticos em resolução maior (atual tem 160px e pode ficar suave nas capas).
- URL do canal Dados Críticos no YouTube para ligar o convite de acompanhar.
- **Livro no notebook (1366×768):** o pé do livro dos personagens fica abaixo da dobra (o piso de 720px do `--hero-w` força rolagem). Já era assim.
- **Arrasto no retrato (celular):** com o mouse, a folha só vira se o arrasto passar da borda da página. Comportamento da biblioteca, já existia; o toque usa swipe e não foi testado com toque real.
- O resumo de cada card da timeline ainda é escrito à mão no `index.html`; poderia vir de `episodios.ts` para não duplicar.

## Próximo passo

Construir o que está em "Em andamento", na branch `feat/mapa-bestiario`, começando pela navegação. Depois, na sessão do Episódio 03: seguir o README ("Episódio novo"), com crônica aprovada capítulo a capítulo antes de subir. O Ep. 03 começa na página 47 e no capítulo 9.
