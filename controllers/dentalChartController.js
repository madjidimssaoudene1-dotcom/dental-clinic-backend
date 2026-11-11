import DentalChart from "../models/DentalChart.js";
import Patient from "../models/Patient.js";

/**
 * Valid FDI tooth numbers for permanent adult teeth.
 */
const validToothNumbers = [
  11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28, 31, 32, 33,
  34, 35, 36, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48,
];

/**
 * Get the complete dental chart for one patient.
 */
export const getPatientDentalChart = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Check that patient exists.
    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    // Get all tooth records for this patient.
    const chart = await DentalChart.find({
      patient: patientId,
    }).sort({
      toothNumber: 1,
    });

    res.status(200).json({
      patient: {
        id: patient._id,
        firstName: patient.firstName,
        lastName: patient.lastName,
      },
      chart,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Add or update a tooth record.
 */
export const updateTooth = async (req, res) => {
  try {
    const { patientId, toothNumber } = req.params;
    const { condition, notes } = req.body;

    // Convert tooth number to a number.
    const tooth = Number(toothNumber);

    // Validate tooth number using the FDI numbering system.
    if (!validToothNumbers.includes(tooth)) {
      return res.status(400).json({
        message: "Invalid tooth number. Use the FDI numbering system.",
      });
    }

    // Check patient exists.
    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    // Create or update the tooth record.
    const toothRecord = await DentalChart.findOneAndUpdate(
      {
        patient: patientId,
        toothNumber: tooth,
      },
      {
        condition,
        notes,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: "Dental chart updated successfully",
      tooth: toothRecord,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
