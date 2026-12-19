# HANDOFF — Corações de Corvale

Atualizado em 2026-12-12, na criação do projeto a partir da casca aprovada.

## Estado atual

- Casca visual aprovada pelo Felipe e convertida para este projeto Vite + TypeScript. Site publicado: https://muse.ai/s/coracoes-de-corvale-jxj6xxlxyxqxlxpxyp/8iszH3FlBLmf0cGYJvLnsZ84sFIAWfbqF4QHmHas9ac
- Cinco áreas prontas: Início, Personagens (livro StPageFlip), Campanha (timeline + diário em overlay), Mundo (mapa com marcadores 1 Vila de Corvale / 2 Casa dos Tubroot e rota), NPCs (Rosa, Jade e Lance Tubroot com painéis e grafos).
- Episódio 01 completo no diário: 4 capítulos, 11 aberturas, páginas 1–22, terminando no cliffhanger da criatura perto de Corvale. **Episódio 02 começa na página 23** (`pageOffset: 22`).
- Conteúdo em `src/data/` (episodios, personagens, npcs, lugares). `src/main.ts` convertido da casca e limpo: TypeScript estrito sem `any`, tipos do conteúdo em `src/data/tipos.ts`, ESLint e Prettier project-local (`npm run lint`, `npm run format:check`).
- Assets em `public/assets/` com nomes genéricos (`asset-NN`): renomear para nomes descritivos é melhoria opcional, com cuidado para atualizar todas as referências.

## Correções de 2026-12-18 (avaliação Impeccable + UI/UX Pro Max)

Contraste de rótulos, capitular do diário, grafo de NPC e botões do livro no celular, botão Voltar entre áreas, cabeçalho e página ímpar do diário (prontos para o Ep. 02). Sobras conhecidas: contraste dos botões laranja e de "Abrir a folha", menu cortado em telas de 320px, título "Diário do Episódio 01" fixo no overlay e na capa (`index.html`, `src/main.ts`).

## Decisões que não reabrir sem o Felipe pedir

Sem cards gooey, sem "Fios em aberto" (volta como quadro de missões quando as missões estiverem concretas), sem placeholder de episódio futuro, sem filtros na Campanha, sem imagem repetida em continuação de capítulo, sem personagens coloridos dentro dos livros, sem line art nos cards da Home. Willow e a criatura só entram nos NPCs depois do Episódio 02.

## Pendências

- Logo Dados Críticos em resolução maior (atual tem 160px e pode ficar suave nas capas).
- URL do canal Dados Críticos no YouTube para ligar o convite de acompanhar.
- Confirmar quem joga com quem (Carol, Sérgio, César) e papéis na mesa.
- Preencher Mundo aos poucos, sem spoiler.

## Próximo passo

Depois da sessão do Episódio 02 (sexta, 20h30–23h30): escrever a crônica, aprovar capítulo a capítulo com o Felipe e atualizar o site seguindo o README. Antes disso, rodar o projeto local no D: e conferir se está igual à casca publicada.
