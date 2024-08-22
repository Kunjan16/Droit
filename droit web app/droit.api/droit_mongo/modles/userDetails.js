// models/UserDetails.js
import { Schema, model } from 'mongoose';

const userDetailsSchema = new Schema({
  dob: {
    type: Date,
    required: true,
  },
  cityOfResidence: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  userId: {
    type: Schema.Types.ObjectId, // Change to ObjectId if userId references another Mongoose model
    required: true,
    ref: 'User', // Assuming `User` is the model name of the User model
  },
});

export default model('UserDetails', userDetailsSchema);
