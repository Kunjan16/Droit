const User = require('../modles/dbDetails').db.User;
const { where } = require('sequelize');
const otpGenrator = require('../utilities/genrate_otp');
const addOtp = require('./otpController').addOtp;
const sendEmail = require('../utilities/otpEmailService').sendEmail;
const jwt = require('jsonwebtoken');

const addUser = async (req, res) => {
  let userDetails = {
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    is_verified: req.body.is_verified !== undefined ? req.body.is_verified : false,
  }
  try {
    const newUser = await User.create(userDetails);
    const otp = otpGenrator.generateOtp(); // Generate a 6-digit OTP
    console.log(otp);
    // Call addOtp function to store the OTP in the database
    const otpResponse = await addOtp(otp, newUser.id);
    console.log(otpResponse);
    // Check if OTP was successfully created
    if (otpResponse.status) {
      await sendEmail(userDetails.email, 'Please find the otp to verify for DROIT CARE app!!', `Your OTP is ${otp}`);

      // Generate JWT token
      const token = jwt.sign({ id: newUser.id, email: userDetails.email }, 'kwdhfpiwqh');

      res.status(201).send({
        status: true,
        message: 'User created successfully. Please verify with OTP',
        user: {
          id: newUser.id,
          email: newUser.email
        },
        token: token
      });
    } else {
      res.status(200).send({
        status: false,
        message: 'User created but OTP creation failed: ' + otpResponse.message,
      });
    }
  } catch (e) {
    res.status(200).send({ status: 'Error', message: e });
  }
}

const updateVerificationStatus = async (req, res,userId) => {
  const status = true;
  try {
    const data = await User.update({ is_verified: status }, { where: { id: userId } });
    res.status(200).send({ status: true, message: 'User verified successfully' });
  } catch (error) {
    res.status(200).send({ status: false, message: error.message });
  }
}

const updatePassword = async (req, res) => {
  let userDetails = {
    email: req.body.email,
  };

  try {
    const user = await User.findOne({ where: { email: userDetails.email } });

    if (!user) {
      return res.status(200).send({ status: false, msg: "User Not Found" }); // Use 404 for not found
    }

    // Calculate expiration time in milliseconds for one hour
    const expirationTime = Date.now() + 60 * 60 * 1000; // 1 hour in milliseconds

    // Generate JWT token with expiry information
    const token = jwt.sign({ email: userDetails.email, exp: Math.floor(expirationTime / 1000) }, 'kwdhfpiwqh');

    const resetLink = `http://localhost:5173/reset-password?token=${token}`;

    await sendEmail(userDetails.email, 'Password Reset Link', `Please find the password reset link for your droit account\n${resetLink}\nthe link is active only for 1 hour`);

    res.status(200).send({ status: true, msg: "Password Reset link sent to your email" });
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.status(200).send({ status: false, msg: "An error occurred. Please try again later" });
  }
};


const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  try {
    // Verify the JWT token
    const decoded = jwt.verify(token, 'kwdhfpiwqh');

    // Check if the token has expired
    const now = Math.floor(Date.now() / 1000); // Current time in seconds
    if (decoded.exp < now) {
      return res.status(200).send({ status: false, msg: "Expired token" });
    }

    const user = await User.findOne({ where: { email: decoded.email } });

    if (!user) {
      return res.status(200).send({ status: false, msg: "Invalid token or user not found" });
    }

    // Update user password (assuming a `password` field in the User model)
    user.password = password;
    await user.save();
    res.status(200).send({ status: true, msg: "Password updated successfully" });
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.status(200).send({ status: false, msg: "Invalid token format or an error occurred" });
  }
};

const getUserDetails = async (req, res) => {
  const email = req.params.email;
  try {
    const userDetails = await User.findAll({
      where: {
        email: email,
      }
    });

    if (userDetails.length === 0) {
      res.status(200).send({ status: false, msg: "User not found" });
    } else {
      res.status(200).send({ status: true, msg: "User already exists. Try logging in!",data: userDetails });
    }
  } catch (error) {
    console.log(error);
    res.status(200).send({ status: false, msg: "An error occurred. Please try again later!" });
  }
}



module.exports = {
  addUser,
  updatePassword,
  resetPassword,
  getUserDetails,
  updateVerificationStatus
}
