import mongoose from "mongoose";
import User from "../models/User.js";

/**
 * Get all users.
 *
 * Only admins can access this controller.
 * Passwords are excluded from the response.
 */
export const getUsers = async (req, res) => {
  try {
    // Get all users and exclude their passwords.
    const users = await User.find().select("-password").sort({ createdAt: -1 });

    res.status(200).json({
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get one user by ID.
 *
 * Returns one user without exposing the password.
 */
export const getUserById = async (req, res) => {
  try {
    // Check whether the supplied ID is a valid MongoDB ObjectId.
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    // Find the user and exclude their password.
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Create a new clinic user.
 *
 * Only admins can create users through this endpoint.
 * Password hashing is handled automatically by the User model.
 */
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check required fields.
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // Check whether the selected role is allowed.
    const allowedRoles = ["admin", "dentist", "assistant"];

    if (role && !allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid user role",
      });
    }

    // Check whether this email is already registered.
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({
        message: "A user with this email already exists",
      });
    }

    // Create the user.
    const user = await User.create({
      name,
      email,
      password,
      role: role || "assistant",
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Update a user's basic information.
 *
 * This controller allows an admin to update
 * the user's name and email.
 */
export const updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    // Check whether the supplied ID is valid.
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    // Find the user.
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check whether another account already uses the new email.
    if (email && email.toLowerCase() !== user.email) {
      const emailExists = await User.findOne({
        email: email.toLowerCase(),
        _id: { $ne: user._id },
      });

      if (emailExists) {
        return res.status(400).json({
          message: "A user with this email already exists",
        });
      }
    }

    // Update only fields that were provided.
    if (name !== undefined) {
      user.name = name;
    }

    if (email !== undefined) {
      user.email = email;
    }

    // Save the updated user.
    await user.save();

    res.status(200).json({
      message: "User updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Change a user's role.
 *
 * Only an admin can promote or change
 * users between admin, dentist and assistant.
 */
export const changeUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    // Check whether the supplied ID is valid.
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    // Validate the new role.
    const allowedRoles = ["admin", "dentist", "assistant"];

    if (!role || !allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Role must be admin, dentist or assistant",
      });
    }

    // Find the user.
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Prevent the current admin from changing their own role.
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot change your own role",
      });
    }

    // Change and save the user's role.
    user.role = role;
    await user.save();

    res.status(200).json({
      message: "User role updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Reset a user's password.
 *
 * The User model hashes the new password automatically
 * before saving it to MongoDB.
 */
export const resetUserPassword = async (req, res) => {
  try {
    const { password } = req.body;

    // Check whether the supplied ID is valid.
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    // Require a password with at least six characters.
    if (!password || password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters",
      });
    }

    // Find the user.
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Assigning the password triggers the pre-save hashing middleware.
    user.password = password;
    await user.save();

    res.status(200).json({
      message: "User password reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Delete a user.
 *
 * Prevents the connected admin from deleting
 * their own account accidentally.
 */
export const deleteUser = async (req, res) => {
  try {
    // Check whether the supplied ID is valid.
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    // Find the user.
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Prevent the authenticated admin from deleting their own account.
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot delete your own account",
      });
    }

    // Delete the user.
    await user.deleteOne();

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
