/**
 * Handle routes that do not exist.
 *
 * This middleware creates a 404 error
 * when no route matches the requested URL.
 */
export const notFound = (req, res, next) => {
  // Create custom error.
  const error = new Error(`Route not found: ${req.originalUrl}`);

  // Set HTTP status.
  res.status(404);

  // Send error to global error handler.
  next(error);
};

/**
 * Global error handler.
 *
 * Handles errors passed using next(error)
 * and returns a consistent JSON response.
 */
export const errorHandler = (err, req, res, next) => {
  // Use existing status code if one was already set.
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message,

    // Show stack trace only during development.
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
