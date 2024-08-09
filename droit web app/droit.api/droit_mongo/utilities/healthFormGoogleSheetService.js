const { google } = require('googleapis');
const { authenticate } = require('@google-cloud/local-auth');
const path = require('path');

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const SPREADSHEET_ID = '1HDtLqhJVmUCh4dDg2SFXMSwqFajkVdF7E92Ld8v2eTY';
const SHEET_NAME = 'Sheet1'; // Change this to your sheet name if different

// Load client secrets from a local file.
async function loadCredentials() {
    try {
        const auth = await authenticate({
            keyfilePath: path.join(__dirname, 'credentials.json'), // Path to your downloaded JSON file
            scopes: SCOPES,
        });
        return google.sheets({ version: 'v4', auth });
    } catch (error) {
        console.error('Error loading credentials:', error);
        throw error; // Re-throw the error to propagate it further if needed
    }
}


async function appendToHealthFormSheet(data) {
    const sheets = await loadCredentials();
    const request = {
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!A2`, // Update range as necessary
        valueInputOption: 'USER_ENTERED',
        resource: {
            values: [data],
        },
    };

    try {
        const response = await sheets.spreadsheets.values.append(request);
        console.log('Data appended:', response.data.updates);
    } catch (err) {
        console.error('Error appending data:', err);
    }
}

module.exports = {
    appendToHealthFormSheet,
};
