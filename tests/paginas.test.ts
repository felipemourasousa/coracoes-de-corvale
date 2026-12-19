import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cabecalhoEpisodio, emAberturas } from '../src/paginas.ts';

test('total par: todas as páginas em pares', () => {
  assert.deepEqual(emAberturas([1, 2, 3, 4]), [
    [1, 2],
    [3, 4],
  ]);
});

test('total ímpar: a última página não some', () => {
  assert.deepEqual(emAberturas([1, 2, 3]), [
    [1, 2],
    [3, undefined],
  ]);
});

test('cabeçalho usa o número do episódio', () => {
  assert.equal(cabecalhoEpisodio(2, 'Capítulo 1'), 'Episódio 02 · Capítulo 1');
});
