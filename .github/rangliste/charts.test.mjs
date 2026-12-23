import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findRank, needsUpdate } from './charts.mjs';

const chart = (length) => ({
  feed: { entry: Array.from({ length }, (_, i) => ({ id: { attributes: { 'im:id': String(i + 1) } } })) },
});

test('der Platz ist die Position in der Liste, ab 1 gezählt', () => {
  assert.equal(findRank(chart(100), '1'), 1);
  assert.equal(findRank(chart(100), '100'), 100);
});

test('nicht gelistet heißt kein Platz', () => {
  assert.equal(findRank(chart(100), '101'), null);
});

test('leere und abgeschnittene Listen gelten als Fehler', () => {
  assert.throws(() => findRank({ feed: {} }, '1'));
  assert.throws(() => findRank(chart(3), '1'));
});

test('geschrieben wird bei neuem Platz, sonst alle sechs Stunden', () => {
  const ranks = [{ category: 'Wortspiele', rank: 35 }];
  const previous = { updatedAt: '2026-12-23T12:00:00.000Z', ranks };

  assert.equal(needsUpdate(null, ranks, new Date('2026-12-23T12:00:00Z')), true);
  assert.equal(needsUpdate(previous, ranks, new Date('2026-12-23T17:59:00Z')), false);
  assert.equal(needsUpdate(previous, ranks, new Date('2026-12-23T18:00:00Z')), true);
  assert.equal(needsUpdate(previous, [{ category: 'Wortspiele', rank: 34 }], new Date('2026-12-23T13:00:00Z')), true);
  assert.equal(needsUpdate(previous, [], new Date('2026-12-23T13:00:00Z')), true);
});
