const router = require("express").Router();
const userDetailsController = require("../controllers/userDetailsController");

// Route to add user details
router.post("/addUserDetails", userDetailsController.addUserDetails);

// Route to get user details by userId
router.get("/getUserDetails/:userId", userDetailsController.getUserDetails);
router.put("/update-user-details/:userId", userDetailsController.updateDetails);
router.put("/update-profile/:userId", userDetailsController.updateProfile);
module.exports = router;
