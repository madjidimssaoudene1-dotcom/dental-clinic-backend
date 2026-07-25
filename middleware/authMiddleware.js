import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * Protect private routes.
 *
 * This middleware verifies the JWT token sent
 * inside the Authorization header.
 *
 * Expected format:
 *
 * Authorization: Bearer TOKEN
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check whether Authorization header exists
    // and starts with "Bearer".
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // Extract token from:
      // Bearer eyJhbGciOi...
      token = req.headers.authorization.split(" ")[1];
    }

    // Return error if token does not exist.
    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
      });
    }

    // Verify the token using JWT_SECRET.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user stored inside the JWT token.
    const user = await User.findById(decoded.id).select("-password");

    // Return error if the user no longer exists.
    if (!user) {
      return res.status(401).json({
        message: "User associated with this token no longer exists.",
      });
    }

    // Add the authenticated user to the request.
    req.user = user;

    // Continue to the controller.
    next();
  } catch (error) {
    // Token may be invalid or expired.
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
};
