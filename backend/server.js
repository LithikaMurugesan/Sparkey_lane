
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const helmet = require("helmet");
require("dotenv").config();

// Database
const connectDB = require("./config/db");

// Routes
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const authRoutes = require("./routes/authRoutes");
const adminProductRoutes = require("./routes/adminProductRoutes");
const adminCategoryRoutes = require("./routes/adminCategoryRoutes");
const adminEnquiryRoutes = require("./routes/adminEnquiryRoutes");
const adminSettingsRoutes = require("./routes/adminSettingsRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
// Register Mongoose models
require("./models/Category");
require("./models/Product");
require("./models/Enquiry");
require("./models/Admin");

const app = express();

const PORT = process.env.PORT || 5000;
// Trust Render's reverse proxy in production
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}
app.use(helmet());
// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json());

// API routes
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/admin/categories", adminCategoryRoutes);
app.use("/api/admin/enquiries", adminEnquiryRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/settings", settingsRoutes);
// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SparkeyLane API is running!",
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Connect database and start server
async function startServer() {
  try {
    await connectDB();

   app.listen(PORT, "0.0.0.0", () => {
      console.log(
        `SparkeyLane server running at http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}
// Central error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
});

startServer();
