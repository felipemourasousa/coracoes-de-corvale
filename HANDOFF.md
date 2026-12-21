# HANDOFF — Corações de Corvale

Atualizado em 2026-12-21, ao fechar a atualização do Episódio 02 (branch `feat/episodio-02`, ainda sem push e sem merge na `main`).

## Estado atual

- Projeto Vite + TypeScript. Site publicado pelo GitHub Pages a cada push na `main` (ver README). Cinco áreas: Início, Personagens (livro StPageFlip), Campanha (timeline + diário em overlay), Mundo (lugares + mapa), NPCs (cards com painel de background e grafo de vínculos).
- **Episódio 01:** capítulos 1–4, páginas 1–22.
- **Episódio 02 ("Quando a paz dos vales quebrou", jogado em 18/12/2026):** capítulos **5–8**, páginas **23–46** (12 aberturas). Numeração de capítulos e páginas contínua, sem reset (o Ep. 03 começa no capítulo 9). Fim do episódio: o grupo na estrada de volta a Corvale, com a decisão em aberto entre seguir os rastros da criatura ou fazer o ritual na borda do pântano.
- **Campanha:** a linha da timeline liga todos os episódios (calculada em `src/main.ts`). O quadro inteiro do episódio abre o diário na primeira página dele. O resumo do card é escrito a partir do texto aprovado dos capítulos (regra no README, passo 3 de "Episódio novo").
- **Personagens:** Uller, Althea e Kelvis têm página extra do Ep. 02 (`ep02` em `src/data/personagens.ts`).
- **NPCs (8 cards):** Rosamund (antes Rosa), Jade, Lance Tubroot, Willow, A criatura da cevada, Beaks, Aleonora e Liafail Mackross. A criatura segue sem nome, porque o jogo ainda não revelou. Sem placeholder de "novos rostos".
- **Mundo:** lugares visitados no Ep. 02 (campo de cevada, vila de Corvale, lareira da cidade, cabana de Rosamund), três lugares citados e não visitados (pântanos do sul, Senhora Dolorosa, Travessia do Sul) e a história de Gwyrdolin no card "O que o vale conta". Mapa com marcador 3 (cabana de Rosamund, a nordeste de Corvale) e rota de ida e volta do Ep. 02, no mapa da página e no ampliado.
- Conteúdo em `src/data/` (episodios, personagens, npcs, lugares); `src/main.ts` é só lógica. Assets em `public/assets/` como `asset-NN`.
- Arte nova: `asset-39`/`41` (Rosamund, card e rosto), `asset-40`/`42` (Aleonora), `asset-43`/`44` (criatura). A Jade está sem imagem por enquanto (a que estava no card era da Willow).
- Verificação final em 2026-12-21: `tsc --noEmit`, `npm run lint`, `npm run format:check` e `npm run build` limpos. Conferência visual feita no desktop.

## Decisões que não reabrir sem o Felipe pedir

Sem cards gooey, sem "Fios em aberto" (volta como quadro de missões quando as missões estiverem concretas), sem placeholder de episódio futuro, sem "Momentos marcantes", sem filtros na Campanha, sem imagem repetida em continuação de capítulo, sem personagens coloridos dentro dos livros, sem line art nos cards da Home. NPC sem arte usa medalhão de inicial, nunca imagem aleatória. Grafias: Uller, Rudolph, Althea, Kelvis, Willow, Rosamund (Rosa), Beaks, Aleonora, Liafail Mackross, Gwyrdolin, Senhora Dolorosa, Tubroot, Corvale. Carol joga com Althea, Sérgio com Kelvis, Felipe com Uller, Teuri narra. Não existe César na mesa.

## Pendências

- **Aprovação:** confirmar com o Felipe que o texto do Ep. 02 e os resumos estão aprovados antes de dar push/merge.
- **Celular:** não foi conferido nada do Ep. 02 em tela pequena (cards de NPC, grafos, cards de lugar, mapa, páginas extras dos personagens). Sobra conhecida: menu cortado em 320px.
- **Imagens reaproveitadas** nos cards do Mundo, por falta de arte: campo de cevada (arte da estrada), vila de Corvale (arte da casa dos Tubroot) e Travessia do Sul (arte da antiga "cidade de destino").
- **Arte da criatura:** na imagem ela segura uma lança; a crônica fala em espada. O nome oficial da criatura, que vem no arquivo original, não foi usado no site.
- **Imagens guardadas sem uso:** `asset-45` a `asset-51` (7 imagens em WebP). Tudo em `public/assets/` é publicado no build; se alguma for de aventura além do que a mesa jogou (páginas 308–420), mover para fora de `public/`. A `asset-45` é a arte completa da Rosamund, da qual saíram os recortes.
- Posição do marcador 3 no mapa foi escolhida a olho. O mapa mostra "South Crossing" e "The Marshes" ao sul, mas não há marcadores deles nem confirmação de que sejam a Travessia do Sul e os pântanos do texto.
- Logo Dados Críticos em resolução maior (atual tem 160px e pode ficar suave nas capas).
- URL do canal Dados Críticos no YouTube para ligar o convite de acompanhar.
- O resumo de cada card da timeline ainda é escrito à mão no `index.html`; poderia vir de `episodios.ts` para não duplicar.

## Próximo passo

Felipe revisa o site da branch `feat/episodio-02`. Depois da aprovação: push, PR e merge na `main` (o deploy sai sozinho). Na sessão do Episódio 03: seguir o README ("Episódio novo"), com crônica aprovada capítulo a capítulo antes de subir. O Ep. 03 começa na página 47 e no capítulo 9.
