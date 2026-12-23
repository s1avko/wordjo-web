const MAX_AGE_MS = 24 * 60 * 60 * 1000;

const time = new Intl.DateTimeFormat('de-AT', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Vienna',
});

function rankItem({ category, rank }) {
  const item = document.createElement('li');
  const place = document.createElement('strong');
  place.textContent = `Platz ${rank}`;
  item.append(place, ` ${category}`);
  return item;
}

const response = await fetch('/rangliste.json', { cache: 'no-cache' });
const { updatedAt, ranks } = await response.json();

// Lieber keine Plätze als veraltete, falls der stündliche Abruf ausfällt.
if (ranks.length > 0 && Date.now() - Date.parse(updatedAt) < MAX_AGE_MS) {
  const section = document.getElementById('rangliste');
  section.querySelector('ul').replaceChildren(...ranks.map(rankItem));
  section.querySelector('time').textContent = `${time.format(new Date(updatedAt))} Uhr`;
  section.querySelector('time').dateTime = updatedAt;
  section.hidden = false;
}
