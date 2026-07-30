import mongoose from "mongoose";

/**
 * Medical Document Schema
 *
 * Stores uploaded files such as:
 * - X-rays
 * - medical reports
 * - prescriptions
 * - images
 *
 * Every document is linked to a patient.
 */
const medicalDocumentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Document title is required"],
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    originalName: {
      type: String,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
    },

    fileType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const MedicalDocument = mongoose.model(
  "MedicalDocument",
  medicalDocumentSchema,
);

export default MedicalDocument;
