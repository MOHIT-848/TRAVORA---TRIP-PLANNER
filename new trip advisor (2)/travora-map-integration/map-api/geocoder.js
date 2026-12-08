// Nominatim client that respects OpenStreetMap's usage policy:
// - serialized requests with at least 1.1 seconds between requests
// - a descriptive User-Agent with a real contact address set via NOMINATIM_UA
// - in-memory cache so repeated queries are not sent again
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const USER_AGENT =
  process.env.NOMINATIM_UA || "TravoraMap/1.0 (configure NOMINATIM_UA with your contact email)";
const MIN_INTERVAL_MS = 1100;

const cache = new Map();
let queue = Promise.resolve();
let lastCall = 0;

function geocode(query) {
  const key = query.toLowerCase().trim();
  if (cache.has(key)) return Promise.resolve(cache.get(key));

  const job = queue.then(async () => {
    if (cache.has(key)) return cache.get(key);

    const wait = Math.max(0, lastCall + MIN_INTERVAL_MS - Date.now());
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
    lastCall = Date.now();

    const url = `${NOMINATIM_URL}?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`;
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!response.ok) throw new Error(`Nominatim ${response.status}`);

    const data = await response.json();
    const result = data.length
      ? {
          lat: Number.parseFloat(data[0].lat),
          lng: Number.parseFloat(data[0].lon),
          displayName: data[0].display_name,
        }
      : null;

    cache.set(key, result);
    return result;
  });

  queue = job.catch(() => {});
  return job;
}

module.exports = { geocode };
