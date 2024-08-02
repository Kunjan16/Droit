const router = require('express').Router();
const userDetails = require('../controllers/userDetailsController');


router.post('/addUserDetails', userDetails.addUserDetails);
router.get('/getUserDetails/:userId', userDetails.getUserDetails);

module.exports = router;