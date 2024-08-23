import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const newsDataSchema = new Schema({
    title: {
        type: String,
    },
    description: {
        type: String,
    },
    content: {
        type: String,
        required: true,
    },
    buttonName: {
        type: String,
    },
    buttonLink: {
        type: String,
    },

});

const NEWSDATA = model('NEWSDATA', newsDataSchema);
export default NEWSDATA;