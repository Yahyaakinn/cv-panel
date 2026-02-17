/**
 * Body validation middleware
 * @param {Function} schema - zod schema
 */
function validateBody(schema) {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: "Geçersiz veri",
        errors: err.errors || [],
      });
    }
  };
}

module.exports = {
  validateBody,
};