import { Router } from 'express';
import mongoose from 'mongoose';
import pkg from 'jsonwebtoken';

const { sign, verify } = pkg; 
import User from '../modles/userDataModel.js'; // Corrected typo in the path

const router = Router();

// SignIn function
const signIn = async (req, res) => {
    console.log('signing in');
    
    try {
        const { email, password } = req.body;
        console.log('finding user');
        
        // Find user by email
        const user = await User.findOne({ email });
        console.log(user);
        
        if (!user) {
            console.log('user not found');
            return res.status(200).json({ msg: "User Not Found" });
        }

        // Check if password matches
        if (user.password !== password) {
            return res.status(200).json({ msg: "Username or Password is incorrect" });
        }
        console.log("genrating token");
        
        // Generate JWT token
        const token = sign(
            { id: user._id, email: user.email }, 
           'Erdtsa85Rt', // Use environment variable or default
            { expiresIn: '1h' } // Optionally set expiration time
        );

        res.header('auth-token', token).status(200).json({ accessToken: token });

    } catch (error) {
        console.error('Error during sign-in:', error);
        res.status(500).json({ msg: 'Server error' });
    }
}

// Verify token middleware
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ msg: 'Access denied. Token is missing.' });
    }

    try {
        const decoded = verify(token, 'Erdtsa85Rt');
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Token verification error:', error);
        return res.status(401).json({ msg: 'Invalid token.' });
    }
};

export default {
    signIn,
    verifyToken
};
