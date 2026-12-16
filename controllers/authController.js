import mongoose from "mongoose";
import User from "../models/User.js";
import Patient from "../models/Patient.js";
import generateToken from "../utils/generateToken.js";

/**
 * Register a new staff user.
 */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Register a patient and create a linked login account.
 * Both records are created in one database transaction.
 */
export const registerPatient = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      birthDate,
      gender,
      address,
    } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        message: "First name, last name, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "An account with this email already exists",
      });
    }

    let patient;
    let user;

    await session.withTransaction(async () => {
      // Create the patient's medical record.
      const patients = await Patient.create(
        [
          {
            firstName,
            lastName,
            email: normalizedEmail,
            phone,
            birthDate: birthDate || undefined,
            gender,
            address,
          },
        ],
        { session },
      );

      patient = patients[0];

      // Create the login account and link it to the patient.
      const users = await User.create(
        [
          {
            name: `${firstName} ${lastName}`,
            email: normalizedEmail,
            password,
            role: "patient",
            patient: patient._id,
          },
        ],
        { session },
      );

      user = users[0];
    });

    res.status(201).json({
      message: "Patient account registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        patient: patient._id,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "An account with this email already exists",
      });
    }

    res.status(500).json({
      message: "Patient registration failed",
      error: error.message,
    });
  } finally {
    await session.endSession();
  }
};

/**
 * Login a user.
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (user && (await user.matchPassword(password))) {
      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          patient: user.patient || null,
        },
        token: generateToken(user._id),
      });
    }

    res.status(401).json({
      message: "Invalid email or password",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get the authenticated user's profile.
 */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("patient");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
