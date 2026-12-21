# CLAUDE.md — Corações de Corvale

Site da campanha de Legend in the Mist do Felipe (mesa Contos Críticos, Dados Críticos). Stack: Vite + TypeScript vanilla + CSS próprio. Sem React/Next, salvo se virar aplicativo com edição pela tela ou área de membros.

## Regras do Felipe

- **Instalações somente project-local, nunca global** (`--scope project`, Skills CLI sem `-g`). Se a ferramenta já está instalada em qualquer escopo, não reinstalar. Se achar skill duplicada, remover e relatar; a exceção é os dois security-audit (Cloudflare vs toshipon): perguntar antes.
- **OpenSpec é dono da spec.** Uma lista de tarefas só, sem duplicar em outro lugar.
- **Ordem de autoridade de design:** frontend-design esboça → UI/UX Pro Max sistematiza → Impeccable impõe (via `DESIGN.md`) → wondelai consulta. Três autoridades não decidem a mesma coisa.
- **Higiene de contexto:** a 40–45% da janela, parar, salvar estado em `HANDOFF.md`, atualizar o `tasks.md` do OpenSpec e avisar para rodar `/clear` (ou `/compact` com foco, se ele preferir). Checkpoint também a cada mudança de fase. Depois do `/clear`, reler este arquivo, `HANDOFF.md` e o briefing antes de retomar.
- **Modelo e esforço em toda transição:** avisar no formato "Próxima etapa: [fase] — modelo [Sonnet/Opus], esforço [medium/high]". Opus/high para brainstorm, spec, segurança e revisão final; Sonnet/high para construção; Sonnet/medium no resto. Low nunca.
- **Não rodar `npm install` na pasta sincronizada do Google Drive.** Trabalhar em pasta local no D:; Drive é backup do código-fonte, sem `node_modules`.
- Responder em pt-BR, direto e prático. Discordar quando houver fundamento. Construir junto, com escolhas ao longo do caminho; lapidar uma rodada por vez e esperar aprovação.

## Conteúdo e spoiler

- O site cresce conforme a mesa joga. **Nada de spoiler das páginas 308–420 do livro do cenário** (aventuras): só publicar o que já apareceu em jogo. Não inventar nome, rosto, ligação ou fato.
- Crônica de episódio novo: storytelling com costura entre frases, sem encher linguiça e sem cara de relatório. Mandar capítulo a capítulo para o Felipe aprovar antes de subir.
- **Humanizer em toda escrita:** nada de "Não é X, é Y", tríades forçadas, encerramento dramático de uma linha, palavra inflada ou em-dash como conector universal. Dizer o ponto direto, com detalhe concreto.
- Numeração do diário contínua e sem reset entre episódios (automática, em `src/main.ts`). Ep. 01: páginas 1–22. Ep. 02 começa na 23. Capítulos também contínuos entre episódios (Ep. 01: 1–4, Ep. 02: 5–8, campo `n` em `src/data/episodios.ts`).
- Imagens do site em WebP qualidade ~90; fontes em WOFF2. Não apagar originais do Felipe.

## Atualizar a cada episódio

Seguir o passo a passo do `README.md` (seção "Episódio novo"). Conteúdo fica em `src/data/`; `src/main.ts` é só lógica. Ao terminar, atualizar `HANDOFF.md` com estado e próximo passo.
