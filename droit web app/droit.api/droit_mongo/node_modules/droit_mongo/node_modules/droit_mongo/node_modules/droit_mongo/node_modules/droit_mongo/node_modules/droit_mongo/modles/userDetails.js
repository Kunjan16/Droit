// models/UserDetails.js
const mongoose = require('mongoose');

const userDetailsSchema = new mongoose.Schema({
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
    type: mongoose.Schema.Types.ObjectId, // Change to ObjectId if userId references another Mongoose model
    required: true,
    ref: 'User', // Assuming `User` is the model name of the User model
  },
});

module.exports = mongoose.model('UserDetails', userDetailsSchema);
