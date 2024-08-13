const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const otpSchema = new Schema({
  otp: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
}, {
  timestamps: true // This will automatically add `createdAt` and `updatedAt` fields
});

const Otp = mongoose.model('Otp', otpSchema);

module.exports = Otp;
