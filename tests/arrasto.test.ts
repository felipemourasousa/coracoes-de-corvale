import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aproximar, sentidoDoArrasto } from '../src/arrasto.ts';

test('arrastar para a esquerda avança e para a direita volta', () => {
  assert.equal(sentidoDoArrasto(-200, 0), 'proxima');
  assert.equal(sentidoDoArrasto(200, 10), 'anterior');
});

test('toque com tremor do dedo não é arrasto', () => {
  assert.equal(sentidoDoArrasto(0, 0), null);
  assert.equal(sentidoDoArrasto(-29, 0), null);
  assert.equal(sentidoDoArrasto(-30, 0), 'proxima');
});

test('deslize mais vertical que horizontal é rolagem da página', () => {
  assert.equal(sentidoDoArrasto(-40, 200), null);
  assert.equal(sentidoDoArrasto(40, -200), null);
});

test('a ponta do canto anda em direção ao mouse sem passar dele', () => {
  assert.deepEqual(aproximar({ x: 0, y: 0 }, { x: 30, y: 40 }, 10), { x: 6, y: 8 });
  assert.deepEqual(aproximar({ x: 0, y: 0 }, { x: 3, y: 4 }, 10), { x: 3, y: 4 });
  assert.deepEqual(aproximar({ x: 5, y: 5 }, { x: 5, y: 5 }, 10), { x: 5, y: 5 });
});
