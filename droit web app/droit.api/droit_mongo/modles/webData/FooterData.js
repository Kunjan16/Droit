const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FooterDataModel = new Schema({
    description: {
        type: String,
        required: true,
        trim: true,
    },
    instaLink: {
        type: String,
    },
    whatsAppLink: {
        type: String,
    },
    aboutUsLink: {
        type: String,
    },
    contactUsLink: {
        type: String,
    },
    specialitiesLink: {
        type: String,
    },
    resourcesLink: {
        type: String,
    },
    testimonials: {
        type: String,
    },
    mobile: {
        type: String,
    },
    email: {
        type: String,
    },
    address: {
        type: String,
    },
});

const FooterData = mongoose.model('FooterData', FooterDataModel);
module.exports = FooterData;