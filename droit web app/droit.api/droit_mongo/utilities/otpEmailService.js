const nodeEmailer = require('nodemailer');

var transport = nodeEmailer.createTransport({
    service: 'gmail',
    auth:{
        user: 'droitlogin@gmail.com', 
        pass: 'xfje wvfa iipj ymxo',
    },
});

const sendEmail = async (to, subject, text) => {
    const mailOptions = {
      from: '"Droit Care" <droitlogin@gmail.com>',
      to: to,
      subject: subject,
      text: text,
    };
  
    try {
      await transport.sendMail(mailOptions);
      console.log('Email sent successfully');
    } catch (error) {
      console.error('Error sending email:', error);
    }
  };


  module.exports = { sendEmail };