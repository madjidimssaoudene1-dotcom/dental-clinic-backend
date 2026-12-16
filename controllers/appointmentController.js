import Appointment from "../models/Appointment.js";
import Patient from "../models/Patient.js";

/**
 * Get all appointments.
 * Supports filtering by status and date.
 * Used by admin, dentists and assistants.
 */
export const getAppointments = async (req, res) => {
  try {
    const { status, date } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (date) {
      const startDate = new Date(`${date}T00:00:00`);
      const endDate = new Date(`${date}T23:59:59.999`);

      if (
        Number.isNaN(startDate.getTime()) ||
        Number.isNaN(endDate.getTime())
      ) {
        return res.status(400).json({
          message: "Invalid appointment date",
        });
      }

      filter.date = {
        $gte: startDate,
        $lte: endDate,
      };
    }

    const appointments = await Appointment.find(filter)
      .populate("patient", "firstName lastName phone")
      .populate("dentist", "name email")
      .sort({ date: 1 });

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

    res.status(200).json({ appointment });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Create an appointment for a patient.
 * Used by staff members.
 */
export const createAppointment = async (req, res) => {
  try {
    const { patient, date, reason, status, notes } = req.body;

    if (!patient || !date || !reason) {
      return res.status(400).json({
        message: "Patient, date and reason are required",
      });
    }

    const appointmentDate = new Date(date);

    if (Number.isNaN(appointmentDate.getTime())) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    const patientExists = await Patient.findById(patient);

    if (!patientExists) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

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
 * Create an appointment request from a patient account.
 * The patient ID comes from the authenticated user.
 * New requests are saved with pending status.
 */
export const createPatientAppointment = async (req, res) => {
  try {
    const { date, reason } = req.body;

    if (!date || !reason || !reason.trim()) {
      return res.status(400).json({
        message: "Appointment date and reason are required",
      });
    }

    // Make sure the account is linked to a patient record.
    if (!req.user.patient) {
      return res.status(400).json({
        message: "Your account is not linked to a patient record",
      });
    }

    const appointmentDate = new Date(date);

    if (Number.isNaN(appointmentDate.getTime())) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    // Patients can only request future appointments.
    if (appointmentDate <= new Date()) {
      return res.status(400).json({
        message: "Appointment date must be in the future",
      });
    }

    const patientExists = await Patient.findById(req.user.patient);

    if (!patientExists) {
      return res.status(404).json({
        message: "Patient record not found",
      });
    }

    // Create a pending request without assigning a dentist.
    const appointment = await Appointment.create({
      patient: req.user.patient,
      dentist: null,
      date: appointmentDate,
      reason: reason.trim(),
      status: "pending",
    });

    res.status(201).json({
      message: "Appointment request submitted successfully",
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
 * Get appointments belonging only to the logged-in patient.
 */
export const getMyAppointments = async (req, res) => {
  try {
    if (!req.user.patient) {
      return res.status(400).json({
        message: "Your account is not linked to a patient record",
      });
    }

    const appointments = await Appointment.find({
      patient: req.user.patient,
    })
      .populate("dentist", "name email")
      .sort({ date: 1 });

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
 * Update an appointment.
 * Only approved appointment fields can be changed by staff.
 */
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    const allowedFields = ["dentist", "date", "reason", "status", "notes"];
    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    if (updates.date !== undefined) {
      const appointmentDate = new Date(updates.date);

      if (Number.isNaN(appointmentDate.getTime())) {
        return res.status(400).json({
          message: "Invalid appointment date",
        });
      }

      updates.date = appointmentDate;
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      updates,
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
