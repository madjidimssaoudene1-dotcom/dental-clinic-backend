import Prescription from "../models/Prescription.js";
import Patient from "../models/Patient.js";

/**
 * Create a new prescription.
 */
export const createPrescription = async (req, res) => {
  try {
    const { patient, medications, notes } = req.body;

    // Validate required fields.
    if (!patient || !medications || medications.length === 0) {
      return res.status(400).json({
        message: "Patient and medications are required",
      });
    }

    // Check patient exists.
    const patientExists = await Patient.findById(patient);

    if (!patientExists) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    // Create prescription.
    const prescription = await Prescription.create({
      patient,
      dentist: req.user._id,
      medications,
      notes,
    });

    res.status(201).json({
      message: "Prescription created successfully",
      prescription,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get prescriptions for one patient.
 */
export const getPatientPrescriptions = async (req, res) => {
  try {
    const { patientId } = req.params;

    const prescriptions = await Prescription.find({
      patient: patientId,
    })
      .populate("dentist", "name email role")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      count: prescriptions.length,
      prescriptions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
