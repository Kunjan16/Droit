const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const User = require('../modles/userDataModel'); // Corrected typo in the path
const bcrypt = require('bcryptjs');
const router = express.Router();
const SECRET_KEY = 'Erdtsa85Rt';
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
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(200).json({ msg: "Username or Password is incorrect" });
        }
        console.log("generating token");
        
        // Generate JWT token
        const token = jwt.sign(
            { id: user._id, email: user.email }, 
            SECRET_KEY, // Use environment variable or default
            { expiresIn: '1h' } // Optionally set expiration time
        );

        res.header('auth-token', token).status(200).json({ accessToken: token });

    } catch (error) {
        console.error('Error during sign-in:', error);
        res.status(500).json({ msg: 'Server error' });
    }
};

// Verify token middleware
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ msg: 'Access denied. Token is missing.' });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Token verification error:', error);
        return res.status(401).json({ msg: 'Invalid token.' });
    }
};

module.exports = {
    signIn,
    verifyToken
};
