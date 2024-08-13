const HealthForm = require('../modles/healthFormModel'); // Ensure this path is correct
const { sendEmail } = require('../utilities/emailService');
const { appendToHealthFormSheet } = require('../utilities/healthFormGoogleSheetService');

const addHealthForm = async (req, res) => {
    const {
        name,
        phone,
        email,
        dob,
        residence,
        language,
        currentStatus,
        months,
        expected_date_delivery,
        consulting_doctor,
        hospital_name,
        medical_history,
        additional_comments,
    } = req.body;

    try {
        const healthForm = new HealthForm({
            name,
            phone,
            email,
            dob,
            residence,
            language,
            currentStatus,
            months,
            expected_date_delivery,
            consulting_doctor,
            hospital_name,
            medical_history,
            additional_comments,
        });

        await healthForm.save();

        res.status(201).json({
            status: 'success',
            message: 'Form submitted successfully',
        });

        const email_body = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
            color: #333;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        .header {
            background-color: #4CAF50;
            color: #ffffff;
            text-align: center;
            padding: 20px 0;
        }
        .content {
            padding: 20px;
        }
        .content h2 {
            color: #4CAF50;
        }
        .details {
            margin: 20px 0;
        }
        .details div {
            margin-bottom: 10px;
        }
        .footer {
            background-color: #f1f1f1;
            text-align: center;
            padding: 10px 0;
            font-size: 12px;
            color: #777;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to Our Healthcare Platform</h1>
        </div>
        <div class="content">
            <h2>Dear ${healthForm.name},</h2>
            <p>Thank you for registering with us. Here are your details:</p>
            <div class="details">
                <div><strong>Name:</strong> ${healthForm.name}</div>
                <div><strong>Phone Number:</strong> ${healthForm.phone}</div>
                <div><strong>Email:</strong> ${healthForm.email}</div>
                <div><strong>Date of Birth:</strong> ${healthForm.dob}</div>
                <div><strong>Residence:</strong> ${healthForm.residence}</div>
                <div><strong>Preferred Language:</strong> ${healthForm.language}</div>
                <div><strong>Current Status:</strong> ${healthForm.currentStatus}</div>
                <div><strong>Number of Months:</strong> ${healthForm.months}</div>
                <div><strong>Expected Date of Delivery:</strong> ${healthForm.expected_date_delivery}</div>
                <div><strong>Doctor Name:</strong> ${healthForm.consulting_doctor}</div>
                <div><strong>Hospital Name:</strong> ${healthForm.hospital_name}</div>
                <div><strong>Medical History:</strong> ${healthForm.medical_history}</div>
                <div><strong>Additional Comments:</strong> ${healthForm.additional_comments}</div>
            </div>
            <p>If any of the above information is incorrect, please contact us immediately.</p>
            <p>We wish you a healthy and happy journey ahead.</p>
        </div>
        <div class="footer">
            <p>&copy; 2024 TRY Hospital. All rights reserved.</p>
        </div>
    </div>
</body>
</html>`;

        // Send email after query creation
        await sendEmail('droitlogin@gmail.com', healthForm.email, `${healthForm.name} has filled the quick check-in form`, email_body);

        // Send success response
        const medicalHistoryFlattened = medical_history ? medical_history : [];
        const row = [
            name,
            phone,
            email,
            dob,
            residence,
            language,
            currentStatus,
            months,
            expected_date_delivery,
            consulting_doctor,
            hospital_name,
            additional_comments,
            ...medicalHistoryFlattened
        ];
        await appendToHealthFormSheet(row);
    } catch (e) {
        console.error('Error adding health form:', e);
        res.status(500).json({
            status: 'error',
            message: 'Failed to add health form. Please try again later.',
        });
    }
}

module.exports = {
    addHealthForm,
}
