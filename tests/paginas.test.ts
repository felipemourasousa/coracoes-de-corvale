import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cabecalhoEpisodio, emAberturas, inicioDoCapituloVizinho } from '../src/paginas.ts';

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

/* capítulos começando nas páginas 1, 6 e 12 */
const inicios = [1, 6, 12];
const vizinho = (primeira: number, ultima: number, sentido: 'proxima' | 'anterior') =>
  inicioDoCapituloVizinho(inicios, primeira, ultima, sentido);

test('para a frente: começo do próximo capítulo', () => {
  assert.equal(vizinho(0, 0, 'proxima'), 1); // capa
  assert.equal(vizinho(1, 2, 'proxima'), 6);
  assert.equal(vizinho(5, 6, 'proxima'), 12); // o capítulo 2 já está à vista
});

test('para trás: começo do capítulo anterior', () => {
  assert.equal(vizinho(13, 14, 'anterior'), 6);
  assert.equal(vizinho(11, 12, 'anterior'), 6);
  assert.equal(vizinho(5, 6, 'anterior'), 1); // a abertura leva o nome do capítulo 2
});

test('nas pontas: volta ao começo do capítulo 1 e não passa do último', () => {
  assert.equal(vizinho(3, 4, 'anterior'), 1);
  assert.equal(vizinho(1, 2, 'anterior'), null);
  assert.equal(vizinho(0, 0, 'anterior'), null);
  assert.equal(vizinho(13, 14, 'proxima'), null);
});
