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
      enum: ["admin", "dentist", "assistant"],
      default: "assistant",
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Hash the user's password before saving.
 * Runs automatically whenever the password is created or changed.
 */
userSchema.pre("save", async function () {
  // Stop if the password was not changed.
  if (!this.isModified("password")) {
    return;
  }

  // Generate a salt.
  const salt = await bcrypt.genSalt(10);

  // Hash the password before saving it.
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