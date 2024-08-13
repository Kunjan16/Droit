const { generateOtp } = require('../utilities/genrate_otp');
const { sendEmail } = require('../utilities/otpEmailService');
const Otp = require('../modles/otpModel'); // Updated path if necessary
const User = require('../modles/userDataModel'); // Ensure this path is correct

// Add OTP
const addOtp = async (otp, userId) => {
  const otpDetails = { otp, userId };
  try {
    const newOtp = new Otp(otpDetails);
    await newOtp.save();
    return { status: true, message: 'OTP created successfully' };
  } catch (e) {
    return { status: false, message: e.message };
  }
};

// Send OTP for Verification
const sendOtpForVerification = async (req, res) => {
  try {
    const { email, id } = req.body;
    const updatedOtp = generateOtp();

    // Find or create an OTP record
    let otpRecord = await Otp.findOne({ userId: id });
    if (otpRecord) {
      // Update existing record
      otpRecord.otp = updatedOtp;
      await otpRecord.save();
    } else {
      // Create new record
      otpRecord = new Otp({ otp: updatedOtp, userId: id });
      await otpRecord.save();
    }

    res.status(200).send({ status: true, message: 'OTP sent successfully' });

    // Send email with the OTP
    await sendEmail(email, "OTP for login to droit", `Your OTP to login and verify for droit is ${updatedOtp}`);
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.status(500).send({ status: false, message: error.message || 'An error occurred' });
  }
};

// Get OTP Details
const getOtpDetails = async (req, res) => {
  try {
    const { userId, otp: userEnteredOtp } = req.params;

    const otpRecord = await Otp.findOne({ userId });
    if (!otpRecord) {
      return res.status(200).send({ status: false, message: 'OTP not found' });
    }

    // Check if user-entered OTP matches stored OTP
    if (otpRecord.otp !== userEnteredOtp) {
      return res.status(200).send({ status: false, message: 'Invalid OTP' });
    } else {
      // Delete OTP after successful verification
      await Otp.deleteOne({ userId });

      // Update user verification status
      await User.updateOne({ _id: userId }, { is_verified: true });

      return res.status(200).send({ status: true, message: 'Verification Successful' });
    }
  } catch (e) {
    res.status(500).send({ status: false, message: e.message });
  }
};

// Delete OTP
const deleteOtp = async (req, res) => {
  try {
    const { userId } = req.params;
    await Otp.deleteOne({ userId });
    res.status(200).send({ status: true, message: 'OTP deleted successfully' });
  } catch (e) {
    res.status(500).send({ status: false, message: e.message });
  }
};

// Update OTP
const updateOtp = async (req, res) => {
  try {
    const { userId } = req.params;
    const { email } = req.body;
    const updatedOtp = generateOtp();

    // Find OTP and update it
    const otpRecord = await Otp.findOne({ userId });
    if (otpRecord) {
      otpRecord.otp = updatedOtp;
      await otpRecord.save();
    } else {
      // Create new record if not found
      const newOtp = new Otp({ otp: updatedOtp, userId });
      await newOtp.save();
    }

    res.status(200).send({ status: true, message: 'OTP sent successfully' });

    // Send email with the new OTP
    await sendEmail(email, "OTP for login to droit", `Your OTP to login and verify for droit is ${updatedOtp}`);
  } catch (e) {
    res.status(500).send({ status: false, message: e.message });
  }
};

module.exports = {
  addOtp,
  deleteOtp,
  getOtpDetails,
  updateOtp,
  sendOtpForVerification,
};
