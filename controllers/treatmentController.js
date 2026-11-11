import Treatment from "../models/Treatment.js";
import Patient from "../models/Patient.js";
import Payment from "../models/Payment.js";

/**
 * Get all treatments.
 * Also returns basic patient and dentist information.
 */
export const getTreatments = async (req, res) => {
  try {
    const treatments = await Treatment.find()
      .populate("patient", "firstName lastName")
      .populate("dentist", "name email role")
      .sort({ date: -1 });

    res.status(200).json({
      count: treatments.length,
      treatments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get one treatment by ID.
 * Returns detailed information about a treatment.
 */
export const getTreatmentById = async (req, res) => {
  try {
    const treatment = await Treatment.findById(req.params.id)
      .populate("patient")
      .populate("dentist", "name email role");

    if (!treatment) {
      return res.status(404).json({
        message: "Treatment not found",
      });
    }

    res.status(200).json({
      treatment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get treatment history for one patient.
 *
 * Returns every treatment associated
 * with the selected patient's ID.
 */
export const getTreatmentsByPatient = async (req, res) => {
  try {
    const patientId = req.params.patientId;

    // Verify that the patient exists.
    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    // Find treatments belonging to the patient.
    const treatments = await Treatment.find({
      patient: patientId,
    })
      .populate("dentist", "name email role")
      .sort({
        date: -1,
      });

    res.status(200).json({
      patient: {
        id: patient._id,
        firstName: patient.firstName,
        lastName: patient.lastName,
      },
      count: treatments.length,
      treatments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Create a treatment.
 * Links the treatment to a patient and the logged-in user.
 */
export const createTreatment = async (req, res) => {
  try {
    const { patient, type, description, cost, status, date, notes } = req.body;

    if (!patient || !type) {
      return res.status(400).json({
        message: "Patient and treatment type are required",
      });
    }

    const patientExists = await Patient.findById(patient);

    if (!patientExists) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    const treatment = await Treatment.create({
      patient,
      dentist: req.user._id,
      type,
      description,
      cost,
      status,
      date,
      notes,
    });

    res.status(201).json({
      message: "Treatment created successfully",
      treatment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Update a treatment.
 * Updates the selected treatment using its ID.
 */
export const updateTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.findById(req.params.id);

    if (!treatment) {
      return res.status(404).json({
        message: "Treatment not found",
      });
    }

    const updatedTreatment = await Treatment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: "Treatment updated successfully",
      treatment: updatedTreatment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Delete a treatment.
 * Prevents deletion if the treatment has payment records.
 */
export const deleteTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.findById(req.params.id);

    if (!treatment) {
      return res.status(404).json({
        message: "Treatment not found",
      });
    }

    // Check whether this treatment has any payments.
    const existingPayment = await Payment.findOne({
      treatment: treatment._id,
    });

    // Protect the financial history.
    if (existingPayment) {
      return res.status(400).json({
        message:
          "This treatment cannot be deleted because it has payment records. Please preserve its financial history.",
      });
    }

    // Delete the treatment only when no payments exist.
    await treatment.deleteOne();

    res.status(200).json({
      message: "Treatment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
