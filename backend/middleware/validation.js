const { body, validationResult } = require('express-validator');
const { ApiError } = require('../utils');

// Validation rules for user registration
const validateRegistration = [
  body('sponsorId')
    .notEmpty()
    .withMessage('Sponsor ID is required')
    .isLength({ min: 3, max: 20 })
    .withMessage('Sponsor ID must be between 3-20 characters')
    .matches(/^[A-Za-z0-9]+$/)
    .withMessage('Sponsor ID can only contain letters and numbers'),

  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2-50 characters')
    .matches(/^[A-Za-z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),

  body('mobile')
    .notEmpty()
    .withMessage('Mobile number is required')
    .isMobilePhone('en-IN')
    .withMessage('Please enter a valid Indian mobile number')
    .isLength({ min: 10, max: 10 })
    .withMessage('Mobile number must be exactly 10 digits'),

  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)')
];

// Validation rules for user login with mobile
const validateLogin = [
  body('mobile')
    .notEmpty()
    .withMessage('Mobile number is required')
    .isMobilePhone('en-IN')
    .withMessage('Please enter a valid Indian mobile number'),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Validation rules for user login with storeid
const validateStoreIdLogin = [
  body('storeid')
    .notEmpty()
    .withMessage('Store ID is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(error => ({
      field: error.path,
      message: error.msg
    }));
    
    throw new ApiError(400, 'Validation failed', formattedErrors);
  }
  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateStoreIdLogin,
  handleValidationErrors
};
