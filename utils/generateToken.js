import jwt from "jsonwebtoken";

/**
 * Generate a JWT token for an authenticated user.
 *
 * The user's MongoDB ID is stored inside the token
 * so the server can identify the user later.
 *
 * @param {string} userId - MongoDB user ID.
 * @returns {string} Generated JWT token.
 */
const generateToken = (userId) => {
  return jwt.sign(
    {
      id: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    },
  );
};

export default generateToken;
