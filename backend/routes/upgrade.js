const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { ApiResponse, ApiError, asyncHandler } = require('../utils');
const User = require('../models/User');
const PackageUpgrade = require('../models/PackageUpgrade');

// Valid package amounts
const VALID_PACKAGES = [1000, 3000, 5000, 10000];

// POST /api/upgrade/package - Upgrade user package
router.post('/package', asyncHandler(async (req, res) => {
  try {
    const { storeid, password, packageAmount } = req.body;

    // Validate required fields
    if (!storeid) {
      throw new ApiError(400, 'User ID is required');
    }
    if (!password) {
      throw new ApiError(400, 'Password is required');
    }
    if (!packageAmount) {
      throw new ApiError(400, 'Package amount is required');
    }

    // Validate package amount
    const numericPackageAmount = parseInt(packageAmount);
    if (isNaN(numericPackageAmount) || !VALID_PACKAGES.includes(numericPackageAmount)) {
      throw new ApiError(400, `Invalid package amount. Must be one of: ${VALID_PACKAGES.join(', ')}`);
    }

    // Find user by storeid
    const user = await User.findOne({ storeid: storeid.trim() });
    if (!user) {
      throw new ApiError(404, 'User not found with provided User ID');
    }

    // Verify password using bcrypt.compare
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid password');
    }

    // Create new package upgrade record
    const packageUpgrade = new PackageUpgrade({
      user: user._id,
      activatedBy: user._id, // Same user activating their own package
      packageAmount: numericPackageAmount
    });

    // Save the package upgrade
    const savedUpgrade = await packageUpgrade.save();

    // Properly populate user and activatedBy after save
    const populatedUpgrade = await PackageUpgrade.findById(savedUpgrade._id)
      .populate('user', 'storeid name mobile')
      .populate('activatedBy', 'storeid name')
      .exec();

    // Return success response
    res.status(201).json(
      new ApiResponse(
        201,
        {
          packageUpgrade: {
            id: populatedUpgrade._id,
            user: {
              id: populatedUpgrade.user._id,
              storeid: populatedUpgrade.user.storeid,
              name: populatedUpgrade.user.name,
              mobile: populatedUpgrade.user.mobile
            },
            activatedBy: {
              id: populatedUpgrade.activatedBy._id,
              storeid: populatedUpgrade.activatedBy.storeid,
              name: populatedUpgrade.activatedBy.name
            },
            packageAmount: populatedUpgrade.packageAmount,
            upgradedAt: populatedUpgrade.upgradedAt,
            createdAt: populatedUpgrade.createdAt
          }
        },
        'Package upgraded successfully'
      )
    );

  } catch (error) {
    // Log the error for debugging
    console.error('Package upgrade error:', error);

    // If it's already an ApiError, rethrow it
    if (error instanceof ApiError) {
      throw error;
    }

    // Handle mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      throw new ApiError(400, 'Validation failed', validationErrors);
    }

    // Handle mongoose duplicate key errors
    if (error.code === 11000) {
      throw new ApiError(409, 'Duplicate entry found');
    }

    // Generic server error
    throw new ApiError(500, 'Internal server error occurred while upgrading package');
  }
}));

// GET /api/upgrade/history/:storeid - Get package upgrade history for a user
router.get('/history/:storeid', asyncHandler(async (req, res) => {
  try {
    const { storeid } = req.params;

    // Validate storeid parameter
    if (!storeid || !storeid.trim()) {
      throw new ApiError(400, 'User ID is required');
    }

    // Find user by storeid
    const user = await User.findOne({ storeid: storeid.trim() });
    if (!user) {
      throw new ApiError(404, 'User not found with provided User ID');
    }

    // Find all package upgrades for the user
    const packageUpgrades = await PackageUpgrade.find({ user: user._id })
      .populate('user', 'storeid name mobile')
      .populate('activatedBy', 'storeid name')
      .sort({ upgradedAt: -1 }); // Sort by upgradedAt descending (most recent first)

    // Format the response data
    const historyData = packageUpgrades.map(upgrade => ({
      id: upgrade._id, // package upgrade record's unique ID
      activatedBy: {
        id: upgrade.activatedBy._id,
        storeid: upgrade.activatedBy.storeid,
        name: upgrade.activatedBy.name
      },
      packageAmount: upgrade.packageAmount,
      activationDate: upgrade.upgradedAt, // upgradedAt as activation date
      status: upgrade.status
    }));

    // Calculate summary statistics
    const totalUpgrades = packageUpgrades.length;
    const totalAmountInvested = packageUpgrades.reduce((sum, upgrade) => sum + upgrade.packageAmount, 0);
    const latestUpgrade = packageUpgrades.length > 0 ? packageUpgrades[0] : null;

    res.status(200).json(
      new ApiResponse(
        200,
        {
          storeid: user.storeid,
          userName: user.name,
          upgrades: historyData,
          summary: {
            totalUpgrades,
            totalAmountInvested,
            latestUpgrade: latestUpgrade ? {
              packageAmount: latestUpgrade.packageAmount,
              upgradedAt: latestUpgrade.upgradedAt
            } : null
          }
        },
        'Package upgrade history retrieved successfully'
      )
    );

  } catch (error) {
    console.error('Get package upgrade history error:', error);

    // If it's already an ApiError, rethrow it
    if (error instanceof ApiError) {
      throw error;
    }

    // Handle other errors
    throw new ApiError(500, 'Internal server error occurred while retrieving package upgrade history');
  }
}));

// PATCH /api/upgrade/:id - Update package upgrade status (use this endpoint for full control)
router.patch('/:id', asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!status || !['pending', 'accepted', 'rejected'].includes(status)) {
    throw new ApiError(400, 'Valid status is required');
  }
  const upgrade = await PackageUpgrade.findById(req.params.id).populate('user');
  if (!upgrade) {
    throw new ApiError(404, 'Package upgrade record not found');
  }
  upgrade.status = status;
  await upgrade.save();
  res.status(200).json(new ApiResponse(200, { upgrade }, 'Package upgrade status updated'));
}));

// Deprecated: PATCH /api/upgrade/status/:storeid - Use PATCH /api/upgrade/:id instead for precise control
// router.patch('/status/:storeid', ...);

module.exports = router;
