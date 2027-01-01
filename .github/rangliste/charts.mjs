const APPLE = 'https://itunes.apple.com';
const STOREFRONT = 'at';
const RATING_STOREFRONTS = ['at', 'de', 'ch'];
const APP_ID = '6848922811';

// Apple liefert höchstens 100 Plätze, auch wenn man mehr anfragt.
const CHART_LIMIT = 100;
const MIN_CHART_LENGTH = 50;

const HEARTBEAT_MS = 6 * 60 * 60 * 1000;

export function findRank(chart, appId = APP_ID) {
  const entries = chart.feed.entry;
  // Eine leere oder kurze Liste ist ein Ausfall bei Apple und heißt nicht, dass Wordjo herausgefallen ist.
  if (!Array.isArray(entries) || entries.length < MIN_CHART_LENGTH) {
    throw new Error(`Unvollständige Rangliste: ${entries?.length ?? 0} Einträge`);
  }
  const index = entries.findIndex((entry) => entry.id.attributes['im:id'] === appId);
  return index === -1 ? null : index + 1;
}

/** Apple zählt die Sterne je Land, deshalb wiegt jedes Land nach seiner Zahl an Bewertungen. */
export function combineRatings(entries) {
  const count = entries.reduce((sum, { userRatingCount }) => sum + userRatingCount, 0);
  if (count === 0) return null;
  const total = entries.reduce(
    (sum, { averageUserRating, userRatingCount }) => sum + averageUserRating * userRatingCount,
    0,
  );
  return { stars: Number((total / count).toFixed(2)), count };
}

export function needsUpdate(previous, { ranks, rating }, now) {
  if (!previous) return true;
  const isDue = now - Date.parse(previous.updatedAt) >= HEARTBEAT_MS;
  return (
    isDue ||
    JSON.stringify(previous.ranks) !== JSON.stringify(ranks) ||
    JSON.stringify(previous.rating) !== JSON.stringify(rating)
  );
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${url} antwortet mit ${response.status}`);
  return response.json();
}

async function lookUp(storefront) {
  const { results } = await fetchJson(`${APPLE}/lookup?id=${APP_ID}&country=${storefront}`);
  return results;
}

async function fetchCategories() {
  const results = await lookUp(STOREFRONT);
  if (results.length === 0) throw new Error('Wordjo ist im App Store nicht zu finden');
  const [{ genres, genreIds }] = results;
  return genres.map((name, i) => ({ name, id: genreIds[i] }));
}

export async function fetchRanks() {
  const categories = await fetchCategories();
  const ranks = await Promise.all(
    categories.map(async ({ name, id }) => {
      const chart = await fetchJson(
        `${APPLE}/${STOREFRONT}/rss/topfreeapplications/limit=${CHART_LIMIT}/genre=${id}/json`,
      );
      return { category: name, rank: findRank(chart) };
    }),
  );
  return ranks.filter(({ rank }) => rank !== null);
}

export async function fetchRating() {
  const entries = await Promise.all(RATING_STOREFRONTS.map(lookUp));
  return combineRatings(entries.flat());
}
