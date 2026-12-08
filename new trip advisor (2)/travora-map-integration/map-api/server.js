const express = require("express");
const cors = require("cors");
const path = require("path");
const mapRoutes = require("./routes");

const app = express();

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3001",
  "http://127.0.0.1:3001",
]);

app.use(cors({
  origin(origin, callback) {
    // Allow tools such as curl and direct browser navigation with no Origin header.
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error(`CORS origin not allowed: ${origin}`));
  },
  methods: ["GET", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use("/api/map", mapRoutes);
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Travora Map API running at http://localhost:${PORT}`);
});
