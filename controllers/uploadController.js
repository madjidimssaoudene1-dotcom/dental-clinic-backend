import fs from "fs/promises";

import MedicalDocument from "../models/MedicalDocument.js";
import Patient from "../models/Patient.js";

/**
 * Upload a medical document for a specific patient.
 *
 * The uploaded file is stored in the uploads folder,
 * while its information is stored in MongoDB.
 */
export const uploadMedicalFile = async (req, res) => {
  try {
    // Get patient ID from the URL.
    const { patientId } = req.params;

    // Get additional document information from form-data.
    const { title, description } = req.body;

    /**
     * Verify that the patient exists.
     */
    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    /**
     * Verify that a file was uploaded.
     */
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    /**
     * Verify that a title was provided.
     */
    if (!title) {
      return res.status(400).json({
        message: "Document title is required",
      });
    }

    /**
     * Create the document record in MongoDB.
     */
    const document = await MedicalDocument.create({
      patient: patientId,

      // User comes from JWT middleware.
      uploadedBy: req.user._id,

      title,
      description,

      fileName: req.file.filename,
      originalName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
    });

    /**
     * Return the saved document.
     */
    res.status(201).json({
      message: "Medical document uploaded successfully",
      document,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get all medical documents belonging to one patient.
 */
export const getPatientDocuments = async (req, res) => {
  try {
    // Get patient ID from URL.
    const { patientId } = req.params;

    /**
     * Check whether the patient exists.
     */
    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    /**
     * Find documents belonging to the patient.
     */
    const documents = await MedicalDocument.find({
      patient: patientId,
    })
      .populate("uploadedBy", "name email role")
      .sort({
        createdAt: -1,
      });

    /**
     * Return patient and documents.
     */
    res.status(200).json({
      patient: {
        id: patient._id,
        firstName: patient.firstName,
        lastName: patient.lastName,
      },

      count: documents.length,

      documents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Delete a medical document.
 *
 * Deletes both the database record
 * and the stored physical file.
 */
export const deleteMedicalDocument = async (req, res) => {
  try {
    const { id } = req.params;

    // Find document.
    const document = await MedicalDocument.findById(id);

    if (!document) {
      return res.status(404).json({
        message: "Medical document not found",
      });
    }

    /**
     * Try to delete the physical file.
     *
     * If it no longer exists, we continue
     * and still remove the MongoDB record.
     */
    try {
      await fs.unlink(document.filePath);
    } catch (fileError) {
      console.log("Physical file could not be deleted:", fileError.message);
    }

    // Delete database document.
    await document.deleteOne();

    res.status(200).json({
      message: "Medical document deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
