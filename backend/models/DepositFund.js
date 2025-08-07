const mongoose = require('mongoose');

const depositFundSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, required: true },
  transactionId: { type: String },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  depositedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('DepositFund', depositFundSchema);
