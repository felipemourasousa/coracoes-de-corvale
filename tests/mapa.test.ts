import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { PONTOS_DO_MAPA } from '../src/data/mapa.ts';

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
  for (const ponto of PONTOS_DO_MAPA)
    for (const valor of ponto.tokens) assert.equal(typeof valor, 'number');
});
