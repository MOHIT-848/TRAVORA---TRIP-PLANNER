const express = require("express");
const rateLimit = require("express-rate-limit");
const destinations = require("./data/destinations.json");
const { geocode } = require("./geocoder");

const router = express.Router();

// Protect your own server from abuse (separate from Nominatim's 1 req/sec rule).
router.use(rateLimit({ windowMs: 60 * 1000, max: 60 }));

// GET /api/map/destinations -> GeoJSON FeatureCollection of destination pins
router.get("/destinations", (req, res) => {
  res.json({
    type: "FeatureCollection",
    features: destinations.map((d) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [d.lng, d.lat] },
      properties: { id: d.id, name: d.name, country: d.country, kind: "destination" },
    })),
  });
});

// GET /api/map/destinations/:id/attractions -> GeoJSON of that destination's attractions
router.get("/destinations/:id/attractions", (req, res) => {
  const d = destinations.find((x) => x.id === req.params.id);
  if (!d) return res.status(404).json({ error: "Destination not found" });
  res.json({
    type: "FeatureCollection",
    features: d.attractions.map((a) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [a.lng, a.lat] },
      properties: { id: a.id, name: a.name, category: a.category, kind: "attraction", destination: d.id },
    })),
  });
});

// GET /api/map/geocode?q=Hawa Mahal Jaipur -> { lat, lng, displayName }
// Use this once when you ADD a new place, then store the coordinates in your DB.
router.get("/geocode", async (req, res) => {
  const q = (req.query.q || "").trim();
  if (q.length < 2) return res.status(400).json({ error: "Query 'q' is required" });
  try {
    const result = await geocode(q);
    if (!result) return res.status(404).json({ error: "No result found" });
    res.json(result);
  } catch (err) {
    res.status(502).json({ error: "Geocoding service failed" });
  }
});

module.exports = router;
