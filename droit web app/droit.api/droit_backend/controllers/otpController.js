const { generateOtp } = require('../utilities/genrate_otp');
const { updateVerificationStatus } = require('./userController');
const sendEmail = require('../utilities/otpEmailService').sendEmail;
const Otp = require('../modles/dbDetails').db.Otp;
const User = require('../modles/dbDetails').db.User;
const addOtp = async (otp, userId) => {
  let otpDetails = {
    otp: otp,
    userId: userId,
  };
  try {
    const newOtp = await Otp.create(otpDetails);
    return { status: true, message: 'Otp created successfully' };
  } catch (e) {
    return { status: false, message: e.message };
  }
};


const sendOtpForVerification = async (req, res) => {
  try {
    const data = {
      email: req.body.email,
      id: req.body.id,
    }
    const updatedOtp = generateOtp();

    // Use Sequelize's findOrCreate to either find or create a record
    const [otpRecord, created] = await Otp.findOrCreate({
      where: { userId: data.id },
      defaults: { otp: updatedOtp } // This is used only if a new record is created
    });

    // If the record already exists, update the OTP
    if (!created) {
      await otpRecord.update({ otp: updatedOtp });
    }

    res.status(200).send({ status: true, message: 'OTP sent successfully' });

    // Send email with the OTP
    await sendEmail(data.email, "OTP for login to droit.", `Your OTP to login and verify for droit is ${updatedOtp}`);
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.status(500).send({ status: false, message: error.message || 'An error occurred' });
  }
}


const getOtpDetails = async (req, res) => {
  try {
    const otp = await Otp.findOne({
      where: {
        userId: req.params.userId,
      },
    });

    if (!otp) {
      return res.status(200).send({ status: false, message: 'Otp not found' });
    }

    // Check if user-entered OTP matches stored OTP
    const userEnteredOtp = req.params.otp;
    if (otp.otp !== userEnteredOtp) {
      return res.status(200).send({ status: false, message: 'Invalid OTP' });
    } else {
      await Otp.destroy({
        where: {
          userId: req.params.userId
        }
      });
      const data = await User.update({ is_verified: true }, { where: { id: req.params.userId } });
      return res.status(200).send({ status: true, message: 'Verification Successful' });
    }


  } catch (e) {
    res.status(200).send({ status: false, message: e.message });
  }
};


const deleteOtp = async (req, res) => {
  try {
    const otp = await Otp.destroy({
      where: {
        userId: req.params.userId
      }
    });
    res.status(200).send({ 'status': true, 'message': 'Otp deleted successfully' });
  }
  catch (e) {
    res.status(200).send({ 'status': Error, 'message': e });

  }
}

const updateOtp = async (req, res) => {
  try {
    const updatedOtp = generateOtp();
    const userEmail = req.body.email;
    const otp = await Otp.update({
      otp: updatedOtp
    }, {
      where: {
        userId: req.params.userId
      }
    });
    res.status(200).send({ 'status': true, 'message': 'Otp sent successfully' });
    await sendEmail(userEmail, "OTP for login to droit.", `Your OTP to login and verify for droit is ${updatedOtp}`)
  }
  catch (e) {
    res.status(200).send({ 'status': Error, 'message': e });

  }

}

module.exports = {
  addOtp,
  deleteOtp,
  getOtpDetails,
  updateOtp,
  sendOtpForVerification,
}