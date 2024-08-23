import { Router } from 'express';

const router = Router();


import userController from '../controllers/userController.js';

// Route to create a new user
router.post('/create-user', userController.addUser);

// Route to update a user's password
router.patch('/update-password', userController.updatePassword);

// Route to reset a user's password (usually requires verification)
router.post('/reset-password', userController.resetPassword);

// Route to get user details by email
router.get('/get-user/:email', userController.getUserDetails);

// Route to verify a user's email
router.patch('/verify-user', userController.updateVerificationStatus);

export default router;
