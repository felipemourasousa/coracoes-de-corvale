import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { LOCAIS_DO_MAPA, PONTOS_DO_MAPA } from '../src/data/mapa.ts';

// episodios.ts e npcs.ts usam import.meta.env (só existe no Vite): lê o texto.
const ler = (arquivo: string): string =>
  readFileSync(new URL('../src/data/' + arquivo, import.meta.url), 'utf8');

const capitulos = [...ler('episodios.ts').matchAll(/\bn: (\d+),\s+title:/g)].map((m) =>
  Number(m[1]),
);
const npcs = [...ler('npcs.ts').matchAll(/^ {2}(\w+): \{$/gm)].map((m) => m[1]);

test('todo capítulo citado num ponto do mapa existe', () => {
  for (const ponto of PONTOS_DO_MAPA)
    for (const n of ponto.capitulos) assert.ok(capitulos.includes(n), 'capítulo ' + n);
});

test('todo NPC citado num ponto do mapa existe', () => {
  for (const ponto of PONTOS_DO_MAPA)
    for (const chave of ponto.npcs) assert.ok(npcs.includes(chave), 'npc ' + chave);
});

test('toda criatura citada num ponto do mapa existe', () => {
  for (const ponto of PONTOS_DO_MAPA)
    for (const chave of ponto.criaturas) assert.ok(npcs.includes(chave), 'criatura ' + chave);
});

test('todo NPC e criatura já escrito aparece em um ponto do mapa', () => {
  const noMapa = PONTOS_DO_MAPA.flatMap((p) => [...p.npcs, ...p.criaturas]);
  assert.deepEqual(noMapa.toSorted(), npcs.toSorted());
});

test('todo ponto com NPC ou criatura diz onde pôr os tokens', () => {
  for (const ponto of PONTOS_DO_MAPA) {
    assert.equal(!!ponto.tokens.npcs, ponto.npcs.length > 0, 'ponto ' + ponto.n);
    assert.equal(!!ponto.tokens.bestiario, ponto.criaturas.length > 0, 'ponto ' + ponto.n);
  }
});

test('o número desenhado no SVG fica no mesmo lugar do ponto clicável', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const desenhados = [...html.matchAll(/<text\s+x="(\d+)"\s+y="(\d+)"[^>]*>\s*(\d)\s*</g)];
  for (const ponto of PONTOS_DO_MAPA)
    assert.ok(
      desenhados.some((m) => +m[1] === ponto.x && +m[2] === ponto.y && +m[3] === ponto.n),
      'ponto ' + ponto.n,
    );
});

test('todo local do mapa tem descrição na aba Mundo', () => {
  assert.equal(LOCAIS_DO_MAPA.length, 3);
  for (const local of LOCAIS_DO_MAPA)
    assert.ok(ler('lugares.ts').includes("titulo: '" + local.titulo + "'"), local.titulo);
});
