import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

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

const DOCTOR = model('DOCTOR', doctorSchema);
export default DOCTOR;
