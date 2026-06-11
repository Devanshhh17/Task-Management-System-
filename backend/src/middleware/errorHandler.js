const ApiResponse = require('../utils/ApiResponse');

// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Prisma known request error
  if (err.code === 'P2002') {
    return ApiResponse.error(res, 'A record with that value already exists', 409);
  }

  if (err.code === 'P2025') {
    return ApiResponse.error(res, 'Record not found', 404);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return ApiResponse.error(res, 'Invalid token', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return ApiResponse.error(res, 'Token expired', 401);
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return ApiResponse.error(res, message, statusCode);
};

module.exports = errorHandler;
