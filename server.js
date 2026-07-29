import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import treatmentRoutes from "./routes/treatmentRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

/**
 * Load environment variables.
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
 */
app.use(cors());

/**
 * Parse JSON request bodies.
 */
app.use(express.json());

/**
 * Test API route.
 */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Dental Clinic API is running",
  });
});

/**
 * Authentication routes.
 */
app.use("/api/auth", authRoutes);

/**
 * Patient routes.
 */
app.use("/api/patients", patientRoutes);

/**
 * Treatment routes.
 */
app.use("/api/treatments", treatmentRoutes);

/**
 * Appointment routes.
 */
app.use("/api/appointments", appointmentRoutes);

/**
 * Handle routes that don't exist.s
 */
app.use(notFound);

/**
 * Global application error handler.
 *
 * Must be registered after all other routes.
 */
app.use(errorHandler);

/**
 * Define server port.
 */
const PORT = process.env.PORT || 5000;

/**
 * Start server.
 */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
