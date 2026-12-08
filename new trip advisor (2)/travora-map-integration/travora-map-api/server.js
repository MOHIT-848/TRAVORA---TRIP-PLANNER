
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Sample destination and attraction data
const locations = [
  {
    id: 1,
    name: "Jaipur",
    country: "India",
    latitude: 26.9124,
    longitude: 75.7873,
    attractions: [
      {
        name: "Hawa Mahal",
        latitude: 26.9239,
        longitude: 75.8267
      },
      {
        name: "Amber Fort",
        latitude: 26.9855,
        longitude: 75.8513
      },
      {
        name: "City Palace",
        latitude: 26.9258,
        longitude: 75.8237
      }
    ]
  },
  {
    id: 2,
    name: "Manali",
    country: "India",
    latitude: 32.2432,
    longitude: 77.1892,
    attractions: [
      {
        name: "Hadimba Temple",
        latitude: 32.2432,
        longitude: 77.1632
      },
      {
        name: "Solang Valley",
        latitude: 32.3168,
        longitude: 77.1560
      },
      {
        name: "Old Manali",
        latitude: 32.2574,
        longitude: 77.1850
      }
    ]
  }
];

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "Map API running",
    service: "Travora Map API"
  });
});

// Get all map locations
app.get("/api/map", (req, res) => {
  res.json(locations);
});

// Get a particular destination
app.get("/api/map/:id", (req, res) => {
  const location = locations.find(
    item => item.id === Number(req.params.id)
  );

  if (!location) {
    return res.status(404).json({
      message: "Destination not found"
    });
  }

  res.json(location);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Travora Map API running at http://localhost:${PORT}`);
});
