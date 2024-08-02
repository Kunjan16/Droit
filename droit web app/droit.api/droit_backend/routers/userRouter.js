const router = require('express').Router();

const userController = require('../controllers/userController');

router.post('/create-user',userController.addUser);
router.post('/update-password',userController.updatePassword);
router.post('/reset-password',userController.resetPassword);
router.get('/get-user/:email',userController.getUserDetails);
router.patch('/verify-user',userController.updateVerificationStatus);

module.exports = router;