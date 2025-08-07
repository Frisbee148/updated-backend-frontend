const express = require("express");
const router = express.Router();
const { ApiResponse, ApiError, asyncHandler } = require("../utils");
const User = require("../models/User");
const Withdrawal = require("../models/Withdrawal");

// POST /api/withdrawal - Create withdrawal request
router.post(
  "/",
  asyncHandler(async (req, res) => {
    try {
      const {
        storeid,
        amount,
        paymentMethod,
        accountDetails,
        transactionPassword,
      } = req.body;
      if (!storeid || !amount || !paymentMethod || !transactionPassword) {
        throw new ApiError(
          400,
          "User ID, amount, payment method, and transaction password are required"
        );
      }
      const user = await User.findOne({ storeid: storeid.trim() });
      if (!user) {
        throw new ApiError(404, "User not found with provided User ID");
      }
      // Check transaction password
      const isMatch = await user.comparePassword(transactionPassword);
      if (!isMatch) {
        throw new ApiError(401, "Invalid transaction password");
      }
      const withdrawal = new Withdrawal({
        user: user._id,
        amount,
        paymentMethod,
        accountDetails,
      });
      const savedWithdrawal = await withdrawal.save();
      const populatedWithdrawal = await Withdrawal.findById(savedWithdrawal._id)
        .populate("user", "storeid name mobile")
        .exec();
      res
        .status(201)
        .json(
          new ApiResponse(
            201,
            { withdrawal: populatedWithdrawal },
            "Withdrawal request submitted"
          )
        );
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(
        500,
        "Internal server error occurred while creating withdrawal"
      );
    }
  })
);

// PATCH /api/withdrawal/:id - Update withdrawal status
router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || !["pending", "accepted", "rejected"].includes(status)) {
        throw new ApiError(400, "Valid status is required");
      }
      const withdrawal = await Withdrawal.findById(req.params.id).populate(
        "user"
      );
      if (!withdrawal) {
        throw new ApiError(404, "Withdrawal record not found");
      }
      withdrawal.status = status;
      await withdrawal.save();
      // If accepted, deduct amount from user's availableBalance only if amount <= availableBalance and do not allow negative balances
      if (status === "accepted") {
        const user = withdrawal.user;
        const currentBalance = user.availableBalance || 0;
        if (withdrawal.amount <= currentBalance) {
          const newBalance = currentBalance - withdrawal.amount;
          user.availableBalance = newBalance >= 0 ? newBalance : 0;
          await user.save();
        }
        // else: do not change availableBalance, do not set to negative
      }
      res
        .status(200)
        .json(
          new ApiResponse(200, { withdrawal }, "Withdrawal status updated")
        );
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(
        500,
        "Internal server error occurred while updating withdrawal status"
      );
    }
  })
);

// GET /api/withdrawal/history/:storeid - Get withdrawal history for a user
router.get(
  "/history/:storeid",
  asyncHandler(async (req, res) => {
    try {
      const { storeid } = req.params;
      if (!storeid || !storeid.trim()) {
        throw new ApiError(400, "User ID is required");
      }
      const user = await User.findOne({ storeid: storeid.trim() });
      if (!user) {
        throw new ApiError(404, "User not found with provided User ID");
      }
      const withdrawals = await Withdrawal.find({ user: user._id })
        .populate("user", "storeid name mobile")
        .sort({ requestedAt: -1 });
      const historyData = withdrawals.map((w) => ({
        id: w._id,
        amount: w.amount,
        paymentMethod: w.paymentMethod,
        accountDetails: w.accountDetails,
        status: w.status,
        requestedAt: w.requestedAt,
      }));
      res.status(200).json(
        new ApiResponse(
          200,
          {
            storeid: user.storeid,
            userName: user.name,
            withdrawals: historyData,
            summary: {
              totalWithdrawals: withdrawals.length,
              totalAmountWithdrawn: withdrawals.reduce(
                (sum, w) => sum + w.amount,
                0
              ),
              latestWithdrawal: withdrawals.length > 0 ? historyData[0] : null,
            },
          },
          "Withdrawal history retrieved successfully"
        )
      );
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(
        500,
        "Internal server error occurred while retrieving withdrawal history"
      );
    }
  })
);

module.exports = router;
