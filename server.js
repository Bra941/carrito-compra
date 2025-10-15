const express = require("express");
const path = require("path");
const jsonServer = require("json-server");

const app = express();
const router = jsonServer.router(path.join(__dirname, "backend/db.json"));
const middlewares = jsonServer.defaults();

// API under /api
app.use("/api", middlewares, router);

// Serve static frontend (dist first, then root frontend)
app.use(express.static(path.join(__dirname, "frontend/dist")));
app.use(express.static(path.join(__dirname, "frontend")));

// All other routes -> index.html (SPA fallback)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
