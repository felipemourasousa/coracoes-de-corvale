# DESIGN.md — Sistema visual

Identidade Legend in the Mist adaptada: pergaminho, verde floresta profundo, laranja de fogueira, névoa, nós celtas. Fontes oficiais do Creator Resources: **Texturina** (títulos), **Labrada** (texto), **Caveat** (anotações à mão), em WOFF2.

## Tokens (em `src/style.css`)

- Tipografia `--text-*`: legenda/eyebrow 12px, secundário 14px, corpo 16px, abertura 18px, título de card 28px, título de seção clamp 32–44px, display clamp 48–96px, Caveat 24px.
- Texto pequeno sobre pergaminho usa `--fire-ink` e `--gold-ink` (contraste 4,5:1 no tom claro); `--fire` e `--gold` ficam para ornamentos e texto grande.
- Line-height inverso ao tamanho: display 1,08; títulos 1,18; corpo 1,6; pequeno 1,5. Medida de leitura 55–62ch.
- Letter-spacing: títulos grandes −0,015em, corpo 0, botões +0,02em, caixa alta 0,1em.
- Espaçamento só em escala 4/8 (`--space-*`): 4/8/12/16/24/32/48/64/96/128. Título a 8–12px do texto; grupos 16–24px; seções 64–96px.
- Gutter único: 32px desktop, 24px celular; container 1240px. Cards com padding 24px e gaps 24px; card largo de leitura 32px.
- Dentro das folhas dos livros a fonte é proporcional à página (piso ~12,5–14px no celular), exceção registrada para manter paginação e a regra de não rolar dentro do livro.

## Botões

Sistema sm/md/lg: selos 36px desktop e 44px celular; abas, controles dos livros e filtros md 40px; menu e CTAs lg 48px (menu 44px no celular). Padding interno proporcional, gap ícone–rótulo 8px, botões vizinhos com gap 8px, grupos separados por 24px ou mais. Um primário laranja por vista; secundário contornado; terciário/ghost para ações leves. Hover só com mouse fino, transição 180ms, foco visível com anel 2px, pressionado scale 0,98, sem salto de layout. Cards da comitiva: carrossel que gira só por ação do usuário (nada de autoplay). Card central grande e nítido, laterais a 80%, escurecidas, brilho laranja `--fire-2` parado atrás do centro. Troca de 1,6s (o livro leva 1,2s) em `cubic-bezier(.35,.05,.5,1)`, curva medida num vídeo de referência. Gira só por clique: o card lateral vem ao centro, o central abre a folha (arrastar e setas foram testados e descartados). Com `prefers-reduced-motion` o carrossel continua com a mesma troca de 1,6s, pois só se move por ação do usuário (o hover bege de ~300ms vale só na grade sem JS; efeito gooey/liquid foi testado e rejeitado).

## Livros (StPageFlip)

Capa e contracapa duras de couro marrom com logo Dados Críticos; folhas macias dobrando com sombra; virada automática de **1,2 segundo** (era 1,5s; +25% de velocidade a pedido do Felipe em 24/12/2026); o canto que levanta com o mouse anda a 3 ms por px, metade da velocidade anterior, e segue o mouse sem saltar; arrastar o canto sob controle do usuário (no toque em folha única, a folha vira ao soltar o dedo, no sentido do arrasto); clique repetido durante a virada é ignorado; `prefers-reduced-motion` vira em 200ms. **Nenhuma rolagem vertical dentro do livro**: conteúdo que não cabe passa para a folha seguinte. Personagens: um herói por folha, line art à esquerda, texto à direita, tags reais pequenas em negrito itálico com marca-texto amarelo claro abaixo de nome/epíteto. Diário: abre em overlay direto no capítulo 1, sem quadro nem barra de botões (pedido do Felipe em 24/12/2026): o livro ocupa a janela, vira por clique, arrasto ou setas e fecha no ×, no Esc ou no clique fora; os botões de folha só aparecem com foco de teclado. Cada folha de texto traz "Diário da campanha / Corações de Corvale" à esquerda e "Episódio / Capítulo" à direita; imagem só na abertura de capítulo, continuação em caderno dos dois lados, rodapé numerado contínuo "Título do episódio | página". Home usa retratos coloridos; dentro dos livros, só line art.

## Áreas

Início (panorama dos Vales, comitiva), Personagens (livro), Campanha (timeline, um ponto por episódio, só episódios jogados; card com a arte de fundo, véu verde escuro e texto claro por cima, sem tags nem botão: o card inteiro abre o diário), Mapa (solto à esquerda em ~70% da largura, sem moldura de caixa nem ampliação; quadro à direita que acompanha a rolagem, com seletor Locais, NPCs ou Bestiário, um por vez; locais com pin vermelho (o mesmo vermelho, mais pálido e translúcido, no lugar ainda não visitado), descrição física e um link por capítulo que se passou ali; NPCs e criaturas como tokens redondos; até 1000px, coluna única com o quadro acima do mapa), Mundo (lugares físicos visitados ou citados: título e descrição de cerca de 3 linhas sobre a arte, com véu verde que cresce com o texto; embaixo, uma frase por episódio), NPCs (cards que abrem background e grafo de vínculos: laranja ajuda, dourado vínculo, lilás tracejado mistério), Bestiário (cartas 5:7 das criaturas encontradas: arte na frente, o que a mesa viu no verso; zoom no hover, giro no clique, crédito da Son of Oak). No celular o menu desliza para o lado. Rodapé enxuto: logo, título e horário das sessões.
