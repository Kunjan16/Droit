import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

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

const NURSE = model('NURSE', nurseSchema);
export default NURSE;
