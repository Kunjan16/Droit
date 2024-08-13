const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const doctorSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    speciality: {  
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
});

const DOCTOR = mongoose.model('DOCTOR', doctorSchema);
module.exports = DOCTOR;
