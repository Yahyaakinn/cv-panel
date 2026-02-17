/**
 * Global Error Middleware
 */
function errorMiddleware(err, req, res, next) {
  console.error("GLOBAL ERROR:", err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Sunucu hatası";

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = errorMiddleware;