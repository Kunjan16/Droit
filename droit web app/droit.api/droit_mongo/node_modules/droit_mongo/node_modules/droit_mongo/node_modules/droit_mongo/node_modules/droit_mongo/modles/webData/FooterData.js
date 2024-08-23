import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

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

const FooterData = model('FooterData', FooterDataModel);
export default FooterData;