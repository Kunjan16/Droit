const nodemailer = require('nodemailer');
var transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'droitlogin@gmail.com', 
        pass: 'xfje wvfa iipj ymxo',
    },
});

const sendEmail = async (to,from, subject, text) => {
    console.log(from);
    const mailOptions = {
        from: from,
        to: to,
        subject: subject,
        html: text,   
    };

    transport.sendMail(mailOptions,function(error,info){
        if(error){
            console.log(error);
        }else{
            console.log('Email sent: ' + info.response);
        }
    })
};

module.exports = { sendEmail };

