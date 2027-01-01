import assert from 'node:assert/strict';
import { test } from 'node:test';
import { combineRatings, findRank, needsUpdate } from './charts.mjs';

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

test('der Schnitt wiegt jedes Land nach seiner Zahl an Bewertungen', () => {
  const austria = { averageUserRating: 5, userRatingCount: 3 };
  const germany = { averageUserRating: 4, userRatingCount: 1 };
  assert.deepEqual(combineRatings([austria, germany]), { stars: 4.75, count: 4 });
  assert.equal(combineRatings([]), null);
  assert.equal(combineRatings([{ averageUserRating: 0, userRatingCount: 0 }]), null);
});

test('geschrieben wird bei neuem Platz oder neuer Bewertung, sonst alle sechs Stunden', () => {
  const ranks = [{ category: 'Wortspiele', rank: 35 }];
  const rating = { stars: 5, count: 5 };
  const previous = { updatedAt: '2026-12-23T12:00:00.000Z', ranks, rating };
  const at = (time) => new Date(`2026-12-23T${time}:00Z`);

  assert.equal(needsUpdate(null, { ranks, rating }, at('12:00')), true);
  assert.equal(needsUpdate(previous, { ranks, rating }, at('17:59')), false);
  assert.equal(needsUpdate(previous, { ranks, rating }, at('18:00')), true);
  assert.equal(needsUpdate(previous, { ranks: [{ category: 'Wortspiele', rank: 34 }], rating }, at('13:00')), true);
  assert.equal(needsUpdate(previous, { ranks: [], rating }, at('13:00')), true);
  assert.equal(needsUpdate(previous, { ranks, rating: { stars: 4.83, count: 6 } }, at('13:00')), true);
});
