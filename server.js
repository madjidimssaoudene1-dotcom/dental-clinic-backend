import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import treatmentRoutes from "./routes/treatmentRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import dentalChartRoutes from "./routes/dentalChartRoutes.js";
import prescriptionRoutes from "./routes/prescriptionRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import userRoutes from "./routes/userRoutes.js";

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
 * Make files inside the uploads folder publicly accessible.
 */
app.use("/uploads", express.static("uploads"));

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
 * Admin user-management routes.
 */
app.use("/api/users", userRoutes);

/**
 * Patient routes.
 */
app.use("/api/patients", patientRoutes);

/**
 * Treatment routes.
 */
app.use("/api/treatments", treatmentRoutes);

/**
 * Payment routes.
 */
app.use("/api/payments", paymentRoutes);

/**
 * Appointment routes.
 */
app.use("/api/appointments", appointmentRoutes);

//** Dental Chart routes */
app.use("/api/dental-chart", dentalChartRoutes);

app.use("/api/prescriptions", prescriptionRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/uploads", uploadRoutes);

/**
 * Health check route.
 *
 * Used to verify that the backend server
 * is running correctly.
 */
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Dental Clinic API is healthy",
    timestamp: new Date().toISOString(),
  });
});

/**
 * Handle routes that don't exist.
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
