const {sendEmail} = require('../utilities/emailService');
const userQuery = require('../modles/dbDetails').db.UserQuery; 
const {appendToSheet} = require('../utilities/googleSheetService');
const addUserQuery = async (req, res) => {
  const { name, email,phone, type_of_service, description,medical_histor } = req.body;

  try {
    const query = await userQuery.create({
      name, email,phone, type_of_service, description,medical_histor
    });

    // Send email after query creation
    await sendEmail('droitlogin@gmail.com',query.email, `${type_of_service} Query raised by ${name}`, `Name: ${name}\nEmail: ${email}\nPhone Number: ${phone}\nType Of Service: ${type_of_service}\nDescription: ${description}\nMedical History: ${medical_histor}`);
    //customer@droit.com
    // Send success response
    await appendToSheet([name, email,phone, type_of_service, description,medical_histor]);
    res.status(201).json({
      status: 'success',
      message: 'Query submitted successfully',
    });

  } catch (error) {
    console.error('Error adding query:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to add query. Please try again later.',
    });
  }
};

module.exports = {
  addUserQuery,
};
