// models/HealthForm.js
import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const healthFormSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    dob: {
        type: Date,
        required: true
    },
    residence: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    currentStatus: {
        type: String,
        required: true
    },
    months: {
        type: Number,
        required: false
    },
    expected_date_delivery: {
        type: Date,
        required: false
    },
    consulting_doctor: {
        type: String,
        required: true
    },
    hospital_name: {
        type: String,
        required: false
    },
    medical_history: {
        type: [String],
        required: false
    },
    additional_comments: {
        type: String,
        required: false
    }
});

const HealthForm = model('HealthForm', healthFormSchema);

export default HealthForm;
