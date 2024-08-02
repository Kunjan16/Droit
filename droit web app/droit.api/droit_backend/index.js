const express = require("express");
const app = express();
const cors = require('cors');
//Middleware
app.use(cors());
app.use(express.json());

app.use(express.urlencoded({extended: true}));

const queryRouter = require('./routers/queryRouter');
const healthForm = require('./routers/healthFormRouter');
const userRouter = require('./routers/userRouter');
const otpRouter = require('./routers/otpRouter');
const authRouter = require('./routers/auth/signInRouter');
const userDetails = require('./routers/userDetailsRouter');
app.use('/api',userRouter);
app.use('/api',otpRouter);
app.use('/api',queryRouter);
app.use('/api',healthForm);
app.use('/api',authRouter);
app.use('/api',userDetails);



app.get('/',(req,res)=>{
    res.send('Server is up');
});

app.listen(3000,()=>{
    console.log(`Server is running on port`);
})