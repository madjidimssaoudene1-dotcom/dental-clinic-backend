import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

/**
 * Register a new user.
 *
 * Checks whether the email already exists,
 * creates the user and returns a JWT token.
 */
export const registerUser = async (req, res) => {
  try {
    // Get user information from the request body.
    const { name, email, password, role } = req.body;

    // Verify that required fields are provided.
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // Check whether another user already uses this email.
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Create a new user.
    // Password hashing is handled automatically by the User model.
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    // Return user information and JWT token.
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
    // Return server error if registration fails.
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Login a user.
 *
 * Verifies email and password.
 * Returns a JWT token if credentials are correct.
 */
export const loginUser = async (req, res) => {
  try {
    // Get email and password from request body.
    const { email, password } = req.body;

    // Verify that both fields are provided.
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find the user by email.
    const user = await User.findOne({ email });

    // Check if the user exists and the password is correct.
    if (user && (await user.matchPassword(password))) {
      return res.status(200).json({
        message: "Login successful",

        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },

        token: generateToken(user._id),
      });
    }

    // Return error for incorrect credentials.
    res.status(401).json({
      message: "Invalid email or password",
    });
  } catch (error) {
    // Return server error if login fails.
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get authenticated user's profile.
 *
 * The auth middleware adds the logged-in user
 * to req.user before this function runs.
 */
export const getProfile = async (req, res) => {
  try {
    // Find the authenticated user without returning the password.
    const user = await User.findById(req.user._id).select("-password");

    // Return error if user does not exist.
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Return the authenticated user's information.
    res.status(200).json({
      user,
    });
  } catch (error) {
    // Return server error.
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
