const express = require("express");
const router = express.Router();
const { uploadSingle } = require("../utils/multer");
const { uploadImage } = require("../utils/cloudinary");
const { ApiResponse, ApiError, asyncHandler } = require("../utils");
const User = require("../models/User");
const Fund = require("../models/Fund");

// PATCH /api/fund/status/:fundId - Update fund status (approve/reject)
router.patch(
  "/status/:fundId",
  asyncHandler(async (req, res) => {
    try {
      const { fundId } = req.params;
      const { status } = req.body;

      // Validate status
      if (!["pending", "accepted", "rejected"].includes(status)) {
        throw new ApiError(400, "Invalid status value");
      }

      // Find and update fund
      const fund = await Fund.findByIdAndUpdate(
        fundId,
        { status },
        { new: true }
      );
      if (!fund) {
        throw new ApiError(404, "Fund not found");
      }

      res.status(200).json(
        new ApiResponse(
          200,
          {
            id: fund._id,
            status: fund.status,
          },
          "Fund status updated successfully"
        )
      );
    } catch (error) {
      console.error("Update fund status error:", error);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        500,
        "Internal server error occurred while updating fund status"
      );
    }
  })
);

// POST /api/fund/addfund - Add a new fund entry with payment screenshot
router.post(
  "/addfund",
  uploadSingle("paymentScreenshot"),
  asyncHandler(async (req, res) => {
    try {
      const { storeid, amount, utr, depositType } = req.body;

      // Validate required fields
      if (!storeid) {
        throw new ApiError(400, "User ID is required");
      }
      if (!amount) {
        throw new ApiError(400, "Amount is required");
      }
      if (!utr) {
        throw new ApiError(400, "UTR is required");
      }

      // Validate amount is a positive number
      const numericAmount = parseFloat(amount);
      if (isNaN(numericAmount) || numericAmount <= 0) {
        throw new ApiError(400, "Amount must be a positive number");
      }

      // Check if file was uploaded
      // Payment screenshot is now optional

      // Find user by storeid
      const user = await User.findOne({ storeid: storeid.trim() });
      if (!user) {
        throw new ApiError(404, "User not found with provided User ID");
      }

      // Upload screenshot to Cloudinary
      let screenshotUrl = null;
      if (req.file) {
        try {
          const uploadResult = await uploadImage(
            req.file.buffer,
            "fund-screenshots",
            null,
            {
              resource_type: "image",
              quality: "auto:good",
              format: "jpg",
              transformation: [
                { width: 1000, height: 1000, crop: "limit" },
                { quality: "auto:good" },
              ],
            }
          );
          screenshotUrl = uploadResult.secure_url;
        } catch (uploadError) {
          console.error("Cloudinary upload error:", uploadError);
          throw new ApiError(
            500,
            "Failed to upload payment screenshot. Please try again."
          );
        }
      }

      // Create new fund entry
      const fundData = {
        user: user._id,
        amount: numericAmount,
        utr: utr.trim(),
        screenshotUrl,
      };

      // depositType is not sent from frontend, so do not set it here. It will use the default from the model.

      const newFund = new Fund(fundData);

      // Save fund to database
      const savedFund = await newFund.save();

      // Populate user data for response
      await savedFund.populate("user", "storeid name mobile");

      // Return success response
      res.status(201).json(
        new ApiResponse(
          201,
          {
            fund: {
              id: savedFund._id,
              user: {
                id: savedFund.user._id,
                storeid: savedFund.user.storeid,
                name: savedFund.user.name,
                mobile: savedFund.user.mobile,
              },
              amount: savedFund.amount,
              utr: savedFund.utr,
              screenshotUrl: savedFund.screenshotUrl,
              createdAt: savedFund.createdAt,
            },
          },
          "Fund added successfully"
        )
      );
    } catch (error) {
      // Log the error for debugging
      console.error("Add fund error:", error);

      // If it's already an ApiError, rethrow it
      if (error instanceof ApiError) {
        throw error;
      }

      // Handle mongoose validation errors
      if (error.name === "ValidationError") {
        const validationErrors = Object.values(error.errors).map(
          (err) => err.message
        );
        throw new ApiError(400, "Validation failed", validationErrors);
      }

      // Handle mongoose duplicate key errors
      if (error.code === 11000) {
        throw new ApiError(409, "Duplicate entry found");
      }

      // Generic server error
      throw new ApiError(
        500,
        "Internal server error occurred while adding fund"
      );
    }
  })
);

// GET /api/fund/user/:storeid - Get all funds for a specific user (optional endpoint)
router.get(
  "/user/:storeid",
  asyncHandler(async (req, res) => {
    try {
      const { storeid } = req.params;

      // Find user by storeid
      const user = await User.findOne({ storeid: storeid.trim() });
      if (!user) {
        throw new ApiError(404, "User not found with provided User ID");
      }

      // Find all funds for the user
      const funds = await Fund.find({ user: user._id })
        .populate("user", "storeid name mobile")
        .sort({ createdAt: -1 });

      res.status(200).json(
        new ApiResponse(
          200,
          {
            funds: funds.map((fund) => ({
              id: fund._id,
              user: {
                id: fund.user._id,
                storeid: fund.user.storeid,
                name: fund.user.name,
                mobile: fund.user.mobile,
              },
              amount: fund.amount,
              utr: fund.utr,
              screenshotUrl: fund.screenshotUrl,
              createdAt: fund.createdAt,
            })),
            totalAmount: funds.reduce((sum, fund) => sum + fund.amount, 0),
            count: funds.length,
          },
          "Funds retrieved successfully"
        )
      );
    } catch (error) {
      console.error("Get funds error:", error);

      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError(
        500,
        "Internal server error occurred while retrieving funds"
      );
    }
  })
);

// GET /api/fund/report/:sponsorId - Get fund report for a specific user
router.get(
  "/report/:storeid",
  asyncHandler(async (req, res) => {
    try {
      const { storeid } = req.params;

      // Validate storeid parameter
      if (!storeid || !storeid.trim()) {
        throw new ApiError(400, "User ID is required");
      }

      // Find user by storeid
      const user = await User.findOne({ storeid: storeid.trim() });
      if (!user) {
        throw new ApiError(404, "User not found with provided User ID");
      }

      // Find all funds for the user and populate storeid from User model
      const funds = await Fund.find({ user: user._id })
        .populate("user", "storeid")
        .sort({ createdAt: -1 }); // Most recent first

      // Format the response data with individual fund id
      const reportData = funds.map((fund) => ({
        id: fund._id,
        amount: fund.amount,
        utr: fund.utr,
        screenshotUrl: fund.screenshotUrl,
        depositType: fund.depositType,
        quantity: fund.quantity,
        applyDate: fund.createdAt, // createdAt as apply date
        status: fund.status,
      }));

      // Calculate summary statistics
      const totalAmount = funds.reduce((sum, fund) => sum + fund.amount, 0);
      const pendingCount = funds.filter(
        (fund) => fund.status === "pending"
      ).length;
      const acceptedCount = funds.filter(
        (fund) => fund.status === "accepted"
      ).length;
      const rejectedCount = funds.filter(
        (fund) => fund.status === "rejected"
      ).length;

      res.status(200).json(
        new ApiResponse(
          200,
          {
            storeid: user.storeid,
            funds: reportData,
            summary: {
              totalFunds: funds.length,
              totalAmount: totalAmount,
              pendingCount,
              acceptedCount,
              rejectedCount,
            },
          },
          "Fund report retrieved successfully"
        )
      );
    } catch (error) {
      console.error("Get fund report error:", error);

      // If it's already an ApiError, rethrow it
      if (error instanceof ApiError) {
        throw error;
      }

      // Handle other errors
      throw new ApiError(
        500,
        "Internal server error occurred while retrieving fund report"
      );
    }
  })
);

// GET /api/fund/all - Get all funds (admin endpoint)
router.get(
  "/all",
  asyncHandler(async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;

      // Get total count for pagination
      const totalFunds = await Fund.countDocuments();

      // Find all funds with pagination
      const funds = await Fund.find()
        .populate("user", "sponsorId name mobile")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      res.status(200).json(
        new ApiResponse(
          200,
          {
            funds: funds.map((fund) => ({
              id: fund._id,
              user: {
                id: fund.user._id,
                sponsorId: fund.user.sponsorId,
                name: fund.user.name,
                mobile: fund.user.mobile,
              },
              amount: fund.amount,
              utr: fund.utr,
              screenshotUrl: fund.screenshotUrl,
              createdAt: fund.createdAt,
            })),
            pagination: {
              currentPage: page,
              totalPages: Math.ceil(totalFunds / limit),
              totalFunds,
              hasNextPage: page < Math.ceil(totalFunds / limit),
              hasPrevPage: page > 1,
            },
          },
          "All funds retrieved successfully"
        )
      );
    } catch (error) {
      console.error("Get all funds error:", error);
      throw new ApiError(
        500,
        "Internal server error occurred while retrieving all funds"
      );
    }
  })
);

module.exports = router;
