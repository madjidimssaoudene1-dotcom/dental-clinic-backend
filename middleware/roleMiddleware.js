/**
 * Restrict access based on user role.
 *
 * Example:
 * authorizeRoles("admin", "dentist")
 *
 * Only users with one of the allowed roles
 * can continue to the controller.
 */
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // Check whether the authenticated user's role is allowed.
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Role '${req.user.role}' is not authorized.`,
      });
    }

    // Continue to the next middleware or controller.
    next();
  };
};
