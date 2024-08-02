const User = require('../modles/dbDetails').db.User;
const jwt = require('jsonwebtoken');

const signIn = async (req, res) => {

    try {

        let userDetails = {
            email: req.body.email,
            password: req.body.password,
        }

        const user = await User.findOne({ where: {email: userDetails.email}});

        if(user === null){
            res.status(200).send({msg:"User Not Found"});
        }else{
            if(user.password === userDetails.password){
                // JWT token will generate
                const token = jwt.sign({ 
                    id: user.id,
                    email: user.email, 
                    // exp: Math.floor(Date.now() / 1000) + (60*1), 
                }, 
                'kwdhfpiwqh');
                res.header('auth-token', token).status(201).send({accessToken: token});
                
            }else{
                res.status(200).send({msg: "UserName or Password is not Correct Please enter the correct details"})
            }
        }

    } catch (error) {
        console.log(error);
    }
}

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ msg: 'Access denied. Token is missing.' });
    }

    try {
        const decoded = jwt.verify(token, 'kwdhfpiwqh');
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ msg: 'Invalid token.' });
    }
};



module.exports = {
    signIn,
    verifyToken,
}