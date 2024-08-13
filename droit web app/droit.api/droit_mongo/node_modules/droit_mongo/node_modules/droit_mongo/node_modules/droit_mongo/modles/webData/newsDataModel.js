const mongoose = require('mongoose');
const Schema = mongoose.Schema;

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

const NEWSDATA = mongoose.model('NEWSDATA', newsDataSchema);
module.exports = NEWSDATA;