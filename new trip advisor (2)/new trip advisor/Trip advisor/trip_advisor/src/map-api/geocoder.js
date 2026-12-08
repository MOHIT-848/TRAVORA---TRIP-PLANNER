// Nominatim client that follows OSM's usage policy:
//  - max 1 request per second (serialized queue)
//  - identifying User-Agent
//  - cache results so the same query is never sent twice
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const USER_AGENT = process.env.NOMINATIM_UA || "map-api/1.0 (set-your-contact-email@example.com)";
const MIN_INTERVAL_MS = 1100;

const cache = new Map();
let queue = Promise.resolve();
let lastCall = 0;

function geocode(query) {
  const key = query.toLowerCase();
  if (cache.has(key)) return Promise.resolve(cache.get(key));

  const job = queue.then(async () => {
    if (cache.has(key)) return cache.get(key);
    const wait = Math.max(0, lastCall + MIN_INTERVAL_MS - Date.now());
    if (wait) await new Promise((r) => setTimeout(r, wait));
    lastCall = Date.now();

    const url = `${NOMINATIM_URL}?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) throw new Error(`Nominatim ${res.status}`);
    const data = await res.json();
    const result = data.length
      ? { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon), displayName: data[0].display_name }
      : null;
    cache.set(key, result);
    return result;
  });

  queue = job.catch(() => {}); // keep the queue alive after errors
  return job;
}

module.exports = { geocode };
