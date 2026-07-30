import DentalChart from "../models/DentalChart.js";
import Patient from "../models/Patient.js";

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

    // Validate tooth number.
    const tooth = Number(toothNumber);

    if (tooth < 1 || tooth > 32) {
      return res.status(400).json({
        message: "Tooth number must be between 1 and 32",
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
