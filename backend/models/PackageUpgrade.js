const mongoose = require('mongoose');
const packageUpgradeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  activatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  packageAmount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  upgradedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('PackageUpgrade', packageUpgradeSchema);
