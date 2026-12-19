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

- `index.html` — marcação das cinco áreas (Início, Personagens, Campanha, Mundo, NPCs)
- `src/main.ts` — lógica: navegação, livros, overlays, timeline, grafos
- `src/paginas.ts` — regras puras do diário (pares de páginas, cabeçalho), com teste em `tests/`
- `src/style.css` — sistema visual inteiro (tokens em `DESIGN.md`)
- `src/data/episodios.ts` — crônica e episódios do diário, com `pageOffset`
- `src/data/personagens.ts` — heróis da comitiva
- `src/data/npcs.ts` — NPCs, background e grafos de vínculos
- `src/data/lugares.ts` — lugares do Mundo
- `public/assets/` — imagens WebP e fontes WOFF2

## Episódio novo

1. Escrever a crônica no estilo aprovado (storytelling, sem cara de relatório) e aprovar com o Felipe capítulo a capítulo antes de subir.
2. Adicionar os capítulos e o episódio em `src/data/episodios.ts`, com `pageOffset` igual à última página do episódio anterior (Ep. 01 termina na página 22; Ep. 02 começa na 23). A numeração nunca reseta.
3. Adicionar o card do episódio na timeline em `index.html`.
4. Atualizar personagens, NPCs e lugares só com o que a sessão revelou.
5. `npm test`, `npm run lint`, `npm run format:check` e `npm run build` limpos, e conferência visual desktop/celular.
