import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const otpSchema = new Schema({
  otp: {
    type: String,
    required: true,
  },
  userId: {
    type: _Schema.Types.ObjectId,
    required: true,
  },
}, {
  timestamps: true // This will automatically add `createdAt` and `updatedAt` fields
});

const Otp = model('Otp', otpSchema);

export default Otp;
