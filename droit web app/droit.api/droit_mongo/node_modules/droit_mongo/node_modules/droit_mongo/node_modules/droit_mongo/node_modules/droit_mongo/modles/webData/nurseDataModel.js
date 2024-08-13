const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const nurseSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    qualification: {  
        type: String,
        trim: true,
    },
    experience: {
        type: String,
        trim: true,
    },
    expertise: {
        type: String,
        required: true,
    },
    council_id: {
        type: String,
        required: true,
    },
    pinCode: {
        type: String,
        required: true,
    }
});

const NURSE = mongoose.model('NURSE', nurseSchema);
module.exports = NURSE;
