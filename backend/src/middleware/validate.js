const { validationResult } = require('express-validator');
const ApiResponse = require('../utils/ApiResponse');

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array().map((err) => err.msg).join(', ');
    return ApiResponse.error(res, message, 400);
  }
  next();
};

module.exports = validate;
