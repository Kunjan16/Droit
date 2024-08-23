import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const faqSchema = new Schema({
    question: {
        type: String,
        required: true,
    },
    answer: {
        type: String,
        trim: true,
    }
});

const FAQ = model('FAQ', faqSchema);
export default FAQ;
