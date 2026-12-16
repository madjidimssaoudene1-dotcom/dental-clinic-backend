import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/**
 * User Schema
 * Stores information about users of the dental clinic system.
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
      enum: ["admin", "dentist", "assistant", "patient"],
      default: "assistant",
    },

    // Links a patient login account to its patient record.
    // Staff accounts do not need this field.
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

/**
 * Hash the user's password before saving.
 * Runs automatically whenever the password is created or changed.
 */
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

/**
 * Compare the entered password with the stored hashed password.
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
