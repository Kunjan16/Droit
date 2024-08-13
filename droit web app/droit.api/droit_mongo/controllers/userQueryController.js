const { sendEmail } = require('../utilities/emailService');
const UserQueryDetails = require('../modles/userQueryModel'); // Import the Mongoose model
const { appendToSheet } = require('../utilities/googleSheetService');

const addUserQuery = async (req, res) => {
  const { name, email, phone, type_of_service, description, medical_history } = req.body;

  try {
    // Create a new query entry in the database
    const query = new UserQueryDetails({
      name,
      email,
      phone,
      type_of_service,
      description,
      medical_history,
    });

    // Save the query to the database
    await query.save();

    // Send email after query creation
    await sendEmail(
      'droitlogin@gmail.com',
      email,
      `${type_of_service} Query raised by ${name}`,
      `Name: ${name}\nEmail: ${email}\nPhone Number: ${phone}\nType Of Service: ${type_of_service}\nDescription: ${description}\nMedical History: ${medical_history}`
    );

    // Append query details to Google Sheet
    await appendToSheet([name, email, phone, type_of_service, description, medical_history]);

    // Send success response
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
