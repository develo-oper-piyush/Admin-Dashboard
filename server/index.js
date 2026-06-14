const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const reportRoutes = require("./routes/reportRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

function databaseStatus(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database is not connected. Check MONGO_URI, Atlas network access, and internet/DNS.",
    });
  }

  next();
}

app.get("/api/health", (req, res) => {
  res.json({
    message: "Volunteer Registration API is running",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "not connected",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/volunteers", databaseStatus, volunteerRoutes);
app.use("/api/reports", databaseStatus, reportRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../dist")));
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../dist/index.html"));
  });
}

async function startServer() {
  connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

setInterval(() => {
  if (mongoose.connection.readyState === 0) {
    connectDB();
  }
}, 10000);
