const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the schema for UserQueryDetails
const userQueryDetailsSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    phone: {
        type: Number,
        required: true,
    },
    type_of_service: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    medical_history: {
        type: String,
    },
}, {
    timestamps: true // Optional: Adds createdAt and updatedAt timestamps
});

// Create the model from the schema
const UserQueryDetails = mongoose.model('UserQueryDetails', userQueryDetailsSchema);

module.exports = UserQueryDetails;
