const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CompanyData = new Schema({
    data: [
        {
            title: {
                type: String,
                required: true,
            },
            description: {
                type: String,
                required: true,
                trim: true,
            },
        }
    ]
});

module.exports = mongoose.model('CompanyData', CompanyData);