const express = require("express");
const rateLimit = require("express-rate-limit");
const destinations = require("./data/destinations.json");
const { geocode } = require("./geocoder");

const router = express.Router();

// Protect this API from excessive calls.
router.use(rateLimit({ windowMs: 60 * 1000, max: 60 }));

// GET /api/map/destinations -> GeoJSON FeatureCollection of destination pins
router.get("/destinations", (req, res) => {
  res.json({
    type: "FeatureCollection",
    features: destinations.map((d) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [d.lng, d.lat] },
      properties: {
        id: d.id,
        name: d.name,
        country: d.country,
        kind: "destination",
      },
    })),
  });
});

// GET /api/map/destinations/:id/attractions -> GeoJSON attractions
router.get("/destinations/:id/attractions", (req, res) => {
  const destination = destinations.find((item) => item.id === req.params.id);
  if (!destination) {
    return res.status(404).json({ error: "Destination not found" });
  }

  res.json({
    type: "FeatureCollection",
    features: destination.attractions.map((attraction) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [attraction.lng, attraction.lat],
      },
      properties: {
        id: attraction.id,
        name: attraction.name,
        category: attraction.category,
        kind: "attraction",
        destination: destination.id,
      },
    })),
  });
});

// GET /api/map/geocode?q=Hawa Mahal Jaipur
router.get("/geocode", async (req, res) => {
  const query = (req.query.q || "").trim();
  if (query.length < 2) {
    return res.status(400).json({ error: "Query 'q' is required" });
  }

  try {
    const result = await geocode(query);
    if (!result) return res.status(404).json({ error: "No result found" });
    return res.json(result);
  } catch (error) {
    console.error("Geocoding failed:", error.message);
    return res.status(502).json({ error: "Geocoding service failed" });
  }
});

module.exports = router;
