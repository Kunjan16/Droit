import mongoose from 'mongoose';
import User from '../modles/userDataModel.js'; // Ensure this path is correct
import { generateOtp } from '../utilities/genrate_otp.js';
import otpController from './otpController.js';

const { addOtp } = otpController;

import { sendEmail } from '../utilities/otpEmailService.js';
import pkg from 'jsonwebtoken';

const { sign, verify } = pkg; 

const SECRET_KEY = 'Erdtsa85Rt'; // Use a more secure key in production

const addUser = async (req, res) => {
  const { name, email,phone, password, is_verified } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(200).send({ status: false, message: 'User already exists' });
    }

    // Create a new user instance
    const newUser = new User({
      name,
      email,
      phone,
      password,
      is_verified: is_verified !== undefined ? is_verified : false,
    });

    // Save the new user to the database
    const savedUser = await newUser.save();

    // Generate a 6-digit OTP
    const otp = generateOtp();
    
    // Save the OTP to the OTP table
    const otpResponse = await addOtp(otp, savedUser._id);
    
    if (otpResponse.status) {
      await sendEmail(email, 'Verify your account', `Your OTP is ${otp}`);

      // Generate JWT token
      const token = sign({ id: savedUser._id, email }, SECRET_KEY);

      res.status(201).send({
        status: true,
        message: 'User created successfully. Please verify with OTP',
        user: {
          id: savedUser._id,
          email: savedUser.email,
        },
        token,
      });
    } else {
      // If OTP creation failed, rollback user creation
      await User.findByIdAndDelete(savedUser._id);
      res.status(500).send({
        status: false,
        message: 'User created but OTP creation failed: ' + otpResponse.message,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send({ status: false, message: error.message });
  }
};


// Controller to update the user's verification status
const updateVerificationStatus = async (req, res) => {
  const { userId } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(userId, { is_verified: true }, { new: true });

    if (updatedUser) {
      res.status(200).send({ status: true, message: 'User verified successfully' });
    } else {
      res.status(200).send({ status: false, message: 'User not found' });
    }
  } catch (error) {
    res.status(500).send({ status: false, message: error.message });
  }
};

// Controller to update the user's password
const updatePassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(200).send({ status: false, message: 'User not found' });
    }

    const expirationTime = Date.now() + 60 * 60 * 1000; // 1 hour in milliseconds
    const token = sign({ email, exp: Math.floor(expirationTime / 1000) }, SECRET_KEY);
    const resetLink = `http://localhost:5173/reset-password?token=${token}`;

    await sendEmail(email, 'Password Reset Link', `Please use the following link to reset your password: ${resetLink}. The link is valid for 1 hour.`);

    res.status(200).send({ status: true, message: 'Password reset link sent to your email' });
  } catch (error) {
    console.error(error);
    res.status(500).send({ status: false, message: 'An error occurred. Please try again later.' });
  }
};

// Controller to reset the user's password
const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  try {
    const decoded = verify(token, SECRET_KEY);

    const now = Math.floor(Date.now() / 1000); // Current time in seconds
    if (decoded.exp < now) {
      return res.status(200).send({ status: false, message: 'Token has expired' });
    }

    const user = await User.findOne({ email: decoded.email });
    if (!user) {
      return res.status(200).send({ status: false, message: 'User not found' });
    }

    user.password = password;
    await user.save();
    res.status(200).send({ status: true, message: 'Password updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(200).send({ status: false, message: 'Invalid token or an error occurred' });
  }
};

const getUserDetails = async (req, res) => {
  const { email } = req.params;

  try {
    // Normalize the email to lowercase
    const normalizedEmail = email;

    // Find the user by email
    const user = await User.findOne({ email: normalizedEmail }).select('-password'); // Exclude password from the result

    if (!user) {
      return res.status(404).send({ status: false, message: 'User not found' }); // Use 404 status for not found
    }

    res.status(200).send({
      status: true,
      message: 'User details retrieved successfully',
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      status: false,
      message: 'An error occurred. Please try again later.',
    });
  }
};


export default {
  addUser,
  updatePassword,
  resetPassword,
  getUserDetails,
  updateVerificationStatus,
};
