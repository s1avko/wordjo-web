import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchRanks, fetchRating, needsUpdate } from './charts.mjs';

const FILE = new URL('../../rangliste.json', import.meta.url);

const previous = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : null;
const [ranks, rating] = await Promise.all([
  fetchRanks(),
  // Die Startseite braucht nur die Plätze, ohne neue Bewertung gilt die letzte weiter.
  fetchRating().catch((error) => {
    console.warn(error.message);
    return previous?.rating ?? null;
  }),
]);
const now = new Date();

console.log(ranks.map(({ category, rank }) => `${category}: Platz ${rank}`).join('\n') || 'In keiner Kategorie gelistet');
console.log(rating ? `${rating.stars} Sterne bei ${rating.count} Bewertungen` : 'Noch keine Bewertungen');

if (needsUpdate(previous, { ranks, rating }, now)) {
  writeFileSync(FILE, `${JSON.stringify({ updatedAt: now.toISOString(), ranks, rating }, null, 2)}\n`);
}
