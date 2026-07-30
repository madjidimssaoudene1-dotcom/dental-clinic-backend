import Patient from "../models/Patient.js";
import Treatment from "../models/Treatment.js";
import Appointment from "../models/Appointment.js";

/**
 * Get dashboard statistics.
 *
 * Returns:
 * - Total patients
 * - Total treatments
 * - Total appointments
 * - Scheduled appointments
 * - Completed treatments
 * - Total revenue
 */
export const getDashboardStats = async (req, res) => {
  try {
    /**
     * Count patients.
     */
    const totalPatients = await Patient.countDocuments();

    /**
     * Count treatments.
     */
    const totalTreatments = await Treatment.countDocuments();

    /**
     * Count appointments.
     */
    const totalAppointments = await Appointment.countDocuments();

    /**
     * Count scheduled appointments.
     */
    const scheduledAppointments = await Appointment.countDocuments({
      status: "scheduled",
    });

    /**
     * Count completed treatments.
     */
    const completedTreatments = await Treatment.countDocuments({
      status: "completed",
    });

    /**
     * Calculate revenue from completed treatments.
     */
    const revenueData = await Treatment.aggregate([
      {
        $match: {
          status: "completed",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$cost",
          },
        },
      },
    ]);

    const totalRevenue =
      revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    res.status(200).json({
      totalPatients,
      totalTreatments,
      totalAppointments,
      scheduledAppointments,
      completedTreatments,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get today's appointments.
 */
export const getTodayAppointments = async (req, res) => {
  try {
    // Get beginning of today.
    const start = new Date();

    start.setHours(0, 0, 0, 0);

    // Get end of today.
    const end = new Date();

    end.setHours(23, 59, 59, 999);

    // Find today's appointments.
    const appointments = await Appointment.find({
      date: {
        $gte: start,
        $lte: end,
      },
    })
      .populate("patient", "firstName lastName phone")
      .populate("dentist", "name")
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
 * Get monthly revenue report.
 */
export const getMonthlyRevenue = async (req, res) => {
  try {
    const revenue = await Treatment.aggregate([
      {
        $match: {
          status: "completed",
        },
      },
      {
        $group: {
          _id: {
            year: {
              $year: "$date",
            },
            month: {
              $month: "$date",
            },
          },

          revenue: {
            $sum: "$cost",
          },

          treatments: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    res.status(200).json({
      revenue,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
