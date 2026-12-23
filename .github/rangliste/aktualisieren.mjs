import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchRanks, needsUpdate } from './charts.mjs';

const FILE = new URL('../../rangliste.json', import.meta.url);

const previous = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : null;
const ranks = await fetchRanks();
const now = new Date();

console.log(ranks.map(({ category, rank }) => `${category}: Platz ${rank}`).join('\n') || 'In keiner Kategorie gelistet');

if (needsUpdate(previous, ranks, now)) {
  writeFileSync(FILE, `${JSON.stringify({ updatedAt: now.toISOString(), ranks }, null, 2)}\n`);
}
