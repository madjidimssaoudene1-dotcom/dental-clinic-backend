import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

/**
 * Load environment variables from the .env file.
 */
dotenv.config();

/**
 * Connect to MongoDB.
 */
connectDB();

/**
 * Create Express application.
 */
const app = express();

/**
 * Enable CORS.
 *
 * This will allow the React frontend to communicate
 * with the backend later.
 */
app.use(cors());

/**
 * Parse incoming JSON request bodies.
 */
app.use(express.json());

/**
 * Basic test route.
 *
 * Used to verify that the API is running.
 */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Dental Clinic API is running",
  });
});

/**
 * Authentication routes.
 *
 * Routes start with:
 * /api/auth
 */
app.use("/api/auth", authRoutes);

/**
 * Get server port from environment variables.
 * Uses port 5000 if PORT is not configured.
 */
const PORT = process.env.PORT || 5000;

/**
 * Start the Express server.
 */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
