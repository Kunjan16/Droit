const router = require('express').Router();

const otpController = require('../controllers/otpController');


// router.post('/addOtp',otpController.addOtp);
router.delete('/deleteOtp/:userId',otpController.deleteOtp);
router.get('/getOtpDetails/:userId/:otp',otpController.getOtpDetails);
router.patch('/resend-otp/:userId',otpController.updateOtp);
router.post('/verification-otp',otpController.sendOtpForVerification);
module.exports = router;