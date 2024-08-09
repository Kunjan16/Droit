const router = require("express").Router();
const SignIn = require("../controllers/authController");
const jwt = require('jsonwebtoken');

router.route("/login").post(SignIn.signIn);
router.post('/logout', SignIn.verifyToken, (req, res) => {
    // Expire the token by setting a very short expiration time
    const token = jwt.sign({ exp: Math.floor(Date.now() / 1000) }, 'Erdtsa85Rt');
    res.header('auth-token', token).status(200).json({ msg: 'You are now logged out.' });
});


module.exports = router;