import { Router } from 'express';

const router = Router();

import SignIn from "../controllers/authController.js";
import pkg from 'jsonwebtoken';

const { sign } = pkg; 

router.route("/login").post(SignIn.signIn);
router.post('/logout', SignIn.verifyToken, (req, res) => {
    // Expire the token by setting a very short expiration time
    const token = sign({ exp: Math.floor(Date.now() / 1000) }, 'Erdtsa85Rt');
    res.header('auth-token', token).status(200).json({ msg: 'You are now logged out.' });
});


export default router;