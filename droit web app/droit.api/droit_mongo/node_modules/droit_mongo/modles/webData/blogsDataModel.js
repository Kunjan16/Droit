const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const blogsDataSchema = new Schema({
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

const BLOGSDATA = mongoose.model('BLOGSDATA', blogsDataSchema);
module.exports = BLOGSDATA;