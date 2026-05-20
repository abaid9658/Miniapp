// Load environment variables from .env file
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import our notes router
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// ─────────────────────────────────────────────
// MIDDLEWARE
// ─────────────────────────────────────────────

// Allow requests from React frontend running on port 3000
app.use(cors({ origin: "http://localhost:3000" }));

// Parse incoming JSON request bodies
app.use(express.json());

// ─────────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────────

// Mount the notes router at /api/notes
// All routes inside noteRoutes.js are now prefixed with /api/notes
app.use("/api/notes", noteRoutes);

// Root health-check route (useful to confirm server is running)
app.get("/", (req, res) => {
  res.send("Notes API is running ✓");
});

// ─────────────────────────────────────────────
// DATABASE CONNECTION
// ─────────────────────────────────────────────

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");

    // Only start listening AFTER we have a database connection
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // Exit the process if DB can't connect
  });
