import mongoose from "mongoose";

/**
 * Patient Schema
 * Stores personal and medical information for each patient.
 */
const patientSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
    },

    birthDate: {
      type: Date,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    phone: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    address: {
      type: String,
      trim: true,
    },

    bloodType: {
      type: String,
      trim: true,
    },

    allergies: {
      type: [String],
      default: [],
    },

    medicalHistory: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Patient = mongoose.model("Patient", patientSchema);

export default Patient;
