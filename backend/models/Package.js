const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['gold', 'silver', 'bronze', 'platinum']
  },
  amount: {
    type: Number,
    required: true
  },
  commission: {
    type: Number,
    default: 10 // percent
  }
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);
