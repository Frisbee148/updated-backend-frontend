const express = require('express');
const router = express.Router();
const { ApiResponse, ApiError, asyncHandler } = require('../utils');
const User = require('../models/User');
const DepositFund = require('../models/DepositFund');

// POST /api/deposit-fund - Deposit fund request
router.post('/', asyncHandler(async (req, res) => {
  try {
    const { storeid, amount, paymentMethod, transactionId } = req.body;
    if (!storeid || !amount || !paymentMethod) {
      throw new ApiError(400, 'User ID, amount, and payment method are required');
    }
    const user = await User.findOne({ storeid: storeid.trim() });
    if (!user) {
      throw new ApiError(404, 'User not found with provided User ID');
    }
    const depositFund = new DepositFund({
      user: user._id,
      amount,
      paymentMethod,
      transactionId
    });
    const savedDeposit = await depositFund.save();
    const populatedDeposit = await DepositFund.findById(savedDeposit._id)
      .populate('user', 'storeid name mobile')
      .exec();
    res.status(201).json(new ApiResponse(201, { depositFund: populatedDeposit }, 'Deposit fund request submitted'));
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, 'Internal server error occurred while depositing fund');
  }
}));

// PATCH /api/deposit-fund/:id - Update deposit fund status
router.patch('/:id', asyncHandler(async (req, res) => {
  try {
    const { status } = req.body;
    if (!status || !['pending', 'accepted', 'rejected'].includes(status)) {
      throw new ApiError(400, 'Valid status is required');
    }
    const depositFund = await DepositFund.findById(req.params.id);
    if (!depositFund) {
      throw new ApiError(404, 'Deposit fund record not found');
    }
    depositFund.status = status;
    await depositFund.save();
    res.status(200).json(new ApiResponse(200, { depositFund }, 'Deposit fund status updated'));
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, 'Internal server error occurred while updating deposit fund status');
  }
}));

// GET /api/deposit-fund/history/:storeid - Get deposit fund history for a user
router.get('/history/:storeid', asyncHandler(async (req, res) => {
  try {
    const { storeid } = req.params;
    if (!storeid || !storeid.trim()) {
      throw new ApiError(400, 'User ID is required');
    }
    const user = await User.findOne({ storeid: storeid.trim() });
    if (!user) {
      throw new ApiError(404, 'User not found with provided User ID');
    }
    const deposits = await DepositFund.find({ user: user._id })
      .populate('user', 'storeid name mobile')
      .sort({ depositedAt: -1 });
    const historyData = deposits.map(deposit => ({
      id: deposit._id,
      amount: deposit.amount,
      paymentMethod: deposit.paymentMethod,
      transactionId: deposit.transactionId,
      status: deposit.status,
      depositedAt: deposit.depositedAt
    }));
    res.status(200).json(new ApiResponse(200, {
      storeid: user.storeid,
      userName: user.name,
      deposits: historyData,
      summary: {
        totalDeposits: deposits.length,
        totalAmountDeposited: deposits.reduce((sum, d) => sum + d.amount, 0),
        latestDeposit: deposits.length > 0 ? historyData[0] : null
      }
    }, 'Deposit fund history retrieved successfully'));
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, 'Internal server error occurred while retrieving deposit fund history');
  }
}));

module.exports = router;
