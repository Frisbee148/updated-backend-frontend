const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  sponsorId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    validate: {
      validator: function(v) {
        return /^[6-9]\d{9}$/.test(v); // Indian mobile number validation
      },
      message: 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
    }
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  balance: {
    type: Number,
    default: 50,
    min: 0
  },
  fund: {
    type: Number,
    default: 0,
    min: 0
  },
  package_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    default: null
  },
  storeid: {
    type: String,
    unique: true,
    default: () => Math.random().toString(36).substr(2, 9)
  },
  availableFund: {
    type: Number,
    default: 0
  },
  availableBalance: {
    type: Number,
    default: 50
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);