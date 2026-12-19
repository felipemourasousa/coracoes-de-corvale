import assert from 'node:assert/strict';
import { test } from 'node:test';
import { atravessaCentro, slotDe } from '../src/carrossel.ts';

test('3 cards, ativo 0: esquerda, centro, direita', () => {
  assert.deepEqual(
    [0, 1, 2].map((i) => slotDe(i, 0, 3)),
    [0, 1, -1],
  );
});

test('avançar o ativo desloca todos um passo para a esquerda', () => {
  assert.deepEqual(
    [0, 1, 2].map((i) => slotDe(i, 1, 3)),
    [-1, 0, 1],
  );
  assert.deepEqual(
    [0, 1, 2].map((i) => slotDe(i, 2, 3)),
    [1, -1, 0],
  );
});

test('o card que sai pela esquerda reaparece pela direita (e só ele atravessa)', () => {
  assert.equal(atravessaCentro(-1, 1), true);
  assert.equal(atravessaCentro(1, -1), true);
  assert.equal(atravessaCentro(0, -1), false);
  assert.equal(atravessaCentro(1, 0), false);
});
