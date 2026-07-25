import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/**
 * User Schema
 *
 * Stores information about users who can access
 * the dental clinic management system.
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["admin", "dentist", "assistant"],
      default: "assistant",
    },
  },
  {
    timestamps: true,
  },
);

/**
 * Hash the user's password before saving it.
 *
 * This middleware runs automatically before
 * a user document is saved to MongoDB.
 */
userSchema.pre("save", async function (next) {
  // Do not hash the password again if it was not modified.
  if (!this.isModified("password")) {
    return next();
  }

  // Generate salt for password hashing.
  const salt = await bcrypt.genSalt(10);

  // Replace the plain password with a hashed password.
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

/**
 * Compare a plain password with the hashed password.
 *
 * @param {string} enteredPassword - Password sent during login.
 * @returns {boolean} True if the password is correct.
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
