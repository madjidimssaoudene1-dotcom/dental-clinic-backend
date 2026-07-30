import mongoose from "mongoose";
import Patient from "../models/Patient.js";

import Treatment from "../models/Treatment.js";
import Appointment from "../models/Appointment.js";
import Prescription from "../models/Prescription.js";
import DentalChart from "../models/DentalChart.js";
import MedicalDocument from "../models/MedicalDocument.js";

/**
 * Get all patients.
 *
 * Supports optional search by first name,
 * last name, phone number or email.
 */
export const getPatients = async (req, res) => {
  try {
    // Get search query from URL.
    const { search } = req.query;

    // Create an empty filter by default.
    let filter = {};

    // If search exists, search across multiple fields.
    if (search) {
      filter = {
        $or: [
          {
            firstName: {
              $regex: search,
              $options: "i",
            },
          },
          {
            lastName: {
              $regex: search,
              $options: "i",
            },
          },
          {
            phone: {
              $regex: search,
              $options: "i",
            },
          },
          {
            email: {
              $regex: search,
              $options: "i",
            },
          },
        ],
      };
    }

    // Find patients matching the filter.
    const patients = await Patient.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: patients.length,
      patients,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get one patient by ID.
 * Returns detailed information about a specific patient.
 */
export const getPatientById = async (req, res) => {
  try {
    // Verify that the provided ID is a valid MongoDB ObjectId.
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid patient ID",
      });
    }

    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(200).json({
      patient,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Create a new patient.
 * Stores a new patient inside MongoDB.
 */
export const createPatient = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      birthDate,
      gender,
      phone,
      email,
      address,
      bloodType,
      allergies,
      medicalHistory,
    } = req.body;

    if (!firstName || !lastName) {
      return res.status(400).json({
        message: "First name and last name are required",
      });
    }

    const patient = await Patient.create({
      firstName,
      lastName,
      birthDate,
      gender,
      phone,
      email,
      address,
      bloodType,
      allergies,
      medicalHistory,
    });

    res.status(201).json({
      message: "Patient created successfully",
      patient,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Update a patient.
 * Updates the information of an existing patient.
 */
export const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: "Patient updated successfully",
      patient: updatedPatient,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Delete a patient.
 * Removes a patient from the database.
 */
export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    await patient.deleteOne();

    res.status(200).json({
      message: "Patient deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get the complete record of one patient.
 *
 * Returns:
 * - Patient information
 * - Treatments
 * - Appointments
 * - Prescriptions
 * - Dental chart
 * - Medical documents
 */
export const getCompletePatientRecord = async (req, res) => {
  try {
    const { id } = req.params;

    /**
     * Find the patient.
     */
    const patient = await Patient.findById(id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    /**
     * Get all treatments for this patient.
     */
    const treatments = await Treatment.find({
      patient: id,
    })
      .populate("dentist", "name email role")
      .sort({
        date: -1,
      });

    /**
     * Get all appointments for this patient.
     */
    const appointments = await Appointment.find({
      patient: id,
    })
      .populate("dentist", "name email role")
      .sort({
        date: -1,
      });

    /**
     * Get all prescriptions for this patient.
     */
    const prescriptions = await Prescription.find({
      patient: id,
    })
      .populate("dentist", "name email role")
      .sort({
        createdAt: -1,
      });

    /**
     * Get the patient's dental chart.
     */
    const dentalChart = await DentalChart.find({
      patient: id,
    }).sort({
      toothNumber: 1,
    });

    /**
     * Get all medical documents for this patient.
     */
    const documents = await MedicalDocument.find({
      patient: id,
    })
      .populate("uploadedBy", "name email role")
      .sort({
        createdAt: -1,
      });

    /**
     * Return the complete patient record.
     */
    res.status(200).json({
      patient,
      treatments,
      appointments,
      prescriptions,
      dentalChart,
      documents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
