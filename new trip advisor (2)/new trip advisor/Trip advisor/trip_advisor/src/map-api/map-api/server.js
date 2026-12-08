const express = require("express");
const path = require("path");
const mapRoutes = require("./routes");

const app = express();
app.use("/api/map", mapRoutes);
app.use(express.static(path.join(__dirname, "public"))); // serves the Leaflet demo page

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Map API running on http://localhost:${PORT}`));
