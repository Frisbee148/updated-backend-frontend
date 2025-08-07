const mongoose = require("mongoose");

const fundSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    utr: {
      type: String,
      required: true,
      trim: true,
    },
    screenshotUrl: {
      type: String,
      required: false,
      trim: true,
    },
    depositType: {
      type: String,
      enum: [
        "UPI",
        "NEFT",
        "IMPS",
        "RTGS",
        "Bank Transfer",
        "Online Banking",
        "Other",
      ],
      default: "UPI",
      trim: true,
    },
    quantity: {
      type: Number,
      default: 1,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
fundSchema.index({ user: 1 });
fundSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Fund", fundSchema);
