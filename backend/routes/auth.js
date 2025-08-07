const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validateRegistration, validateLogin, validateStoreIdLogin, handleValidationErrors } = require('../middleware/validation');
const { asyncHandler, ApiResponse, ApiError } = require('../utils');
const router = express.Router();

// POST /register - User registration
router.post('/register', validateRegistration, handleValidationErrors, asyncHandler(async (req, res) => {
  const { sponsorId, name, mobile, password, confirmPassword } = req.body;

  // Validate required fields
  if (!sponsorId || !name || !mobile || !password || !confirmPassword) {
    throw new ApiError(400, 'All fields are required');
  }

  // Check if passwords match
  if (password !== confirmPassword) {
    throw new ApiError(400, 'Passwords do not match');
  }

  // Check if user already exists
  const existingUser = await User.findOne({
    $or: [{ sponsorId }, { mobile }]
  });

  if (existingUser) {
    throw new ApiError(400, 'User with this sponsor ID or mobile number already exists');
  }

  // Create new user
  const user = new User({
    sponsorId,
    name,
    mobile,
    password
  });

  await user.save();

  // Generate JWT token
  const token = jwt.sign(
    { userId: user._id, sponsorId: user.sponsorId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRE || '7d' }
  );

  const responseData = {
    user: {
      id: user._id,
      sponsorId: user.sponsorId,
      name: user.name,
      mobile: user.mobile,
      storeid: user.storeid
    },
    token
  };

  res.status(201).json(new ApiResponse(201, responseData, 'User registered successfully'));
}));

// POST /login - User login
// POST /login/storeid - User login with storeid
router.post('/login/storeid', validateStoreIdLogin, handleValidationErrors, asyncHandler(async (req, res) => {
  const { storeid, password } = req.body;
  if (!storeid || !password) {
    throw new ApiError(400, 'Store ID and password are required');
  }
  const user = await User.findOne({ storeid });
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid credentials');
  }
  const token = jwt.sign(
    { userId: user._id, sponsorId: user.sponsorId, storeid: user.storeid },
    process.env.JWT_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRE || '7d' }
  );
  const responseData = {
    user: {
      id: user._id,
      sponsorId: user.sponsorId,
      name: user.name,
      mobile: user.mobile,
      storeid: user.storeid
    },
    token
  };
  res.status(200).json(new ApiResponse(200, responseData, 'Login successful'));
}));
router.post('/login', asyncHandler(async (req, res) => {
  const { sponsorId, password } = req.body;
  if (!sponsorId || !password) {
    return res.status(400).json(new ApiResponse(400, null, 'Sponsor ID and password are required'));
  }
  const user = await User.findOne({ sponsorId });
  if (!user) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }
  const token = jwt.sign(
    { userId: user._id, sponsorId: user.sponsorId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRE || '7d' }
  );
  const responseData = {
    user: {
      id: user._id,
      sponsorId: user.sponsorId,
      name: user.name,
      mobile: user.mobile
    },
    token
  };
  res.status(200).json(new ApiResponse(200, responseData, 'Login successful'));
}));

// GET /dashboard/:sponsorId - Get user dashboard data
router.get('/dashboard/:sponsorId', asyncHandler(async (req, res) => {
  const { sponsorId } = req.params;

  // Validate sponsorId parameter
  if (!sponsorId) {
    throw new ApiError(400, 'Sponsor ID is required');
  }

  // Find user by sponsorId and select only required fields
  const user = await User.findOne({ sponsorId }).select('sponsorId createdAt balance fund');

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  const responseData = {
    sponsorId: user.sponsorId,
    createdAt: user.createdAt,
    balance: user.balance,
    fund: user.fund
  };

  res.status(200).json(new ApiResponse(200, responseData, 'Dashboard data retrieved successfully'));
}));

module.exports = router;
