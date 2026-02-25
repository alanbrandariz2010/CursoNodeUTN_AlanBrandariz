function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    data: null,
    message: err.message || "Error interno",
  });
}

module.exports = { errorHandler };
