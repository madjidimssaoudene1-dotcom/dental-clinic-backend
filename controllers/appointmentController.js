import Appointment from "../models/Appointment.js";
import Patient from "../models/Patient.js";

/**
 * Get all appointments.
 * Includes patient and dentist information.
 */
/**
 * Get appointments.
 *
 * Supports filtering by appointment status
 * and appointment date.
 */

export const getAppointments = async (req, res) => {
  try {
    // Extract optional query parameters.
    const { status, date } = req.query;

    // Start with an empty MongoDB filter.
    const filter = {};

    // Add status to filter if provided.
    if (status) {
      filter.status = status;
    }

    // Filter appointments for one specific day.
    if (date) {
      // Beginning of selected date.
      const startDate = new Date(`${date}T00:00:00`);

      // Beginning of next day.
      const endDate = new Date(`${date}T23:59:59.999`);

      filter.date = {
        $gte: startDate,
        $lte: endDate,
      };
    }

    // Retrieve matching appointments.
    const appointments = await Appointment.find(filter)
      .populate("patient", "firstName lastName phone")
      .populate("dentist", "name email")
      .sort({
        date: 1,
      });

    res.status(200).json({
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
/**
 * Get one appointment by ID.
 */
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate("patient")
      .populate("dentist", "name email role");

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Create a new appointment.
 * Associates the appointment with a patient
 * and the authenticated user.
 */

export const createAppointment = async (req, res) => {
  try {
    const { patient, date, reason, status, notes } = req.body;

    // Check required fields.
    if (!patient || !date || !reason) {
      return res.status(400).json({
        message: "Patient, date and reason are required",
      });
    }

    // Check that date is valid.
    const appointmentDate = new Date(date);

    if (Number.isNaN(appointmentDate.getTime())) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    // Verify patient exists.
    const patientExists = await Patient.findById(patient);

    if (!patientExists) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    // Create appointment.
    const appointment = await Appointment.create({
      patient,
      dentist: req.user._id,
      date: appointmentDate,
      reason,
      status,
      notes,
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Update an appointment.
 */
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: "Appointment updated successfully",
      appointment: updatedAppointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Delete an appointment.
 */
export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    await appointment.deleteOne();

    res.status(200).json({
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
