import { Router } from 'express';

const router = Router();
import otpController from '../controllers/otpController.js';

// Route to send OTP for verification
router.post('/verification-otp', otpController.sendOtpForVerification);

// Route to delete an OTP record by user ID
router.delete('/deleteOtp/:userId', otpController.deleteOtp);

// Route to get OTP details and verify it
router.get('/getOtpDetails/:userId/:otp', otpController.getOtpDetails);

// Route to update and resend an OTP by user ID
router.patch('/resend-otp/:userId', otpController.updateOtp);

export default router;
