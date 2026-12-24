import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sentidoDoArrasto } from '../src/arrasto.ts';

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
