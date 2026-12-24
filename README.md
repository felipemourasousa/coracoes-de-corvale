# Corações de Corvale

Site de acompanhamento da campanha **Corações de Corvale** (Legend in the Mist, mesa Contos Críticos do canal Dados Críticos). Vite + TypeScript vanilla + CSS próprio, sem framework. Livros com StPageFlip (`page-flip` 2.0.7).

## Como rodar

**Não rode `npm install` dentro da pasta sincronizada do Google Drive.** O Drive tenta sincronizar milhares de arquivos do `node_modules` e trava a instalação. Extraia o projeto numa pasta local, por exemplo `D:\Felipe\Projetos\coracoes-de-corvale-app`, abra essa pasta no VS Code e rode no terminal:

```powershell
npm install
npm run dev
```

Build de produção:

```powershell
npm run build
npm run preview
```

A pasta do Drive serve como cópia/backup do código-fonte, sem `node_modules` e sem `dist`.

## Estrutura

- `index.html` — marcação das sete áreas (Início, Personagens, Campanha, Mapa, Mundo, NPCs, Bestiário)
- `src/main.ts` — lógica: navegação, livros, overlays, timeline, grafos
- `src/paginas.ts` — regras puras do diário (pares de páginas, cabeçalho), com teste em `tests/`
- `src/style.css` — sistema visual inteiro (tokens em `DESIGN.md`)
- `src/data/episodios.ts` — crônica e episódios do diário
- `src/data/personagens.ts` — heróis da comitiva
- `src/data/npcs.ts` — NPCs, background e grafos de vínculos
- `src/data/lugares.ts` — lugares do Mundo
- `src/data/mapa.ts` — locais do mapa (capítulos que se passaram em cada um e posição do pin) e posição dos tokens de NPC e criatura, com teste em `tests/`
- `public/assets/` — imagens WebP e fontes WOFF2

## Episódio novo

1. Escrever a crônica no estilo aprovado (storytelling, sem cara de relatório) e aprovar com o Felipe capítulo a capítulo antes de subir.
2. Adicionar os capítulos e o episódio em `src/data/episodios.ts`. A numeração das páginas continua sozinha (Ep. 01 termina na 22; Ep. 02 começa na 23). A dos capítulos é contínua e vai no campo `n` de cada capítulo, sem reiniciar por episódio (Ep. 01: 1–4; Ep. 02: 5–8; o próximo começa no 9).
3. Adicionar o card do episódio na timeline em `index.html`, com o número dele no botão do título (`data-diary="2"`), que cobre o card inteiro e abre o diário na primeira página do episódio. A arte vai de fundo (`tl-bg`). O resumo tem 2 ou 3 frases, é escrito a partir do texto aprovado dos capítulos, dá a ideia geral e termina num gancho; detalhe de cena fica para a crônica.
4. Atualizar personagens, NPCs e lugares só com o que a sessão revelou. No livro dos heróis, cada episódio é uma página: somar uma entrada em `episodios` de cada herói (`src/data/personagens.ts`), com até 6 itens curtos e a nota de mão. As folhas se montam sozinhas.
   Lugar que já existe ganha uma frase curta do episódio em `historia` (`src/data/lugares.ts`); lugar novo pede descrição física de cerca de 3 linhas, com o que o Teuri narrou ou, na falta, com a parte do livro liberada para jogadores. No mapa, somar o capítulo ao local em `LOCAIS_DO_MAPA` (`src/data/mapa.ts`; mesmos títulos e mesma ordem do Mundo) e os NPCs e criaturas novas em `PONTOS_DO_MAPA`. Criatura nova ganha uma carta na área Bestiário do `index.html`.
5. `npm test`, `npm run lint`, `npm run format:check` e `npm run build` limpos, e conferência visual desktop/celular.

## Publicação (GitHub Pages)

O site é publicado por `.github/workflows/deploy.yml` a cada push na `main`: roda `npm test`, `npm run lint` e `npm run build`, e publica a pasta `dist`. O endereço é `https://felipemourasousa.github.io/coracoes-de-corvale/`.

- O `base` do Vite é `/coracoes-de-corvale/` no build e `/` no `npm run dev`. Se o repositório mudar de nome, trocar em `vite.config.ts`.
- Imagens citadas em texto no TypeScript passam por `urlAsset()` (`src/assets.ts`), para respeitar o `base`. No HTML e no CSS o Vite ajusta sozinho.
- Para conferir o build como ele fica no ar: `npm run build` e `npm run preview`.
