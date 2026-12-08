
const express = require("express");
const cors = require("cors");
const path = require("path");
const mapRoutes = require("./routes");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:3000",
      "http://localhost:3001",
    ],
    methods: ["GET", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// Map API endpoints
app.use("/api/map", mapRoutes);

// Serve the optional standalone map demo
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.json({
    app: "Travora Map API",
    status: "ok",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Travora Map API running at http://localhost:${PORT}`);
});
