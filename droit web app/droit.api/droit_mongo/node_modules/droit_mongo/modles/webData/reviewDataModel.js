import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const reviewSchema = new Schema({
    review: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        trim: true,
    },
    city: {
        type: String,
        trim: true,
    },
    country: {
        type: String,
        required: true,
    }
});

const REVIEW = model('REVIEW', reviewSchema);
export default REVIEW;
