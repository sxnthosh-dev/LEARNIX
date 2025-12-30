const { errorResponse } = require('../utils/response');

const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res) => {
  console.error(err.stack);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  statusCode = statusCode || 500;

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return errorResponse(res, 'Validation error', 400, errors);
  }

  if (err.name === 'CastError') {
    return errorResponse(res, 'Invalid ID format', 400);
  }

  if (err.code === 11000) {
    return errorResponse(res, 'Duplicate field value', 400);
  }

  return errorResponse(res, err.message || 'Internal server error', statusCode);
};

module.exports = {
  notFound,
  errorHandler,
};