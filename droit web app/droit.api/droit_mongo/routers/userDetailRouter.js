import { Router } from 'express';

const router = Router();

import userDetailsController from '../controllers/userDetailsController.js';

// Route to add user details
router.post('/addUserDetails', userDetailsController.addUserDetails);

// Route to get user details by userId
router.get('/getUserDetails/:userId', userDetailsController.getUserDetails);
router.put('/update-user-details/:userId',userDetailsController.updateDetails);
export default router;
