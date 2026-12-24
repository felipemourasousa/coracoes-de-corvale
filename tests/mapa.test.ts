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

test('todo capítulo citado num local do mapa existe', () => {
  for (const local of LOCAIS_DO_MAPA)
    for (const n of local.capitulos) assert.ok(capitulos.includes(n), 'capítulo ' + n);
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
    assert.equal(!!ponto.tokens.npcs, ponto.npcs.length > 0, ponto.titulo);
    assert.equal(!!ponto.tokens.bestiario, ponto.criaturas.length > 0, ponto.titulo);
  }
});

test('os locais do mapa são os mesmos lugares da aba Mundo', () => {
  const noMundo = [...ler('lugares.ts').matchAll(/^ {4}titulo: '(.+)',$/gm)].map((m) => m[1]);
  assert.deepEqual(
    LOCAIS_DO_MAPA.map((l) => l.titulo),
    noMundo,
  );
});

test('local visitado tem capítulo e local só citado não tem', () => {
  const selos = [...ler('lugares.ts').matchAll(/^ {4}selo: '(.+)',$/gm)].map((m) => m[1]);
  LOCAIS_DO_MAPA.forEach((local, i) =>
    assert.equal(local.capitulos.length > 0, selos[i].startsWith('Visitado'), local.titulo),
  );
});
