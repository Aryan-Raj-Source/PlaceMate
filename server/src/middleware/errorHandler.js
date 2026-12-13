export function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.name === 'ZodError') {
    return res.status(400).json({ message: 'Validation failed', details: error.issues });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: 'A record with those details already exists' });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid resource identifier' });
  }

  const status = error.status || error.statusCode || 500;
  const message = status >= 500 ? 'Internal server error' : error.message;
  if (status >= 500) console.error(error);

  return res.status(status).json({ message, ...(error.details ? { details: error.details } : {}) });
}
