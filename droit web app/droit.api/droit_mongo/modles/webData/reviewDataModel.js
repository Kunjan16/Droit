const mongoose = require('mongoose');
const Schema = mongoose.Schema;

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

const REVIEW = mongoose.model('REVIEW', reviewSchema);
module.exports = REVIEW;
