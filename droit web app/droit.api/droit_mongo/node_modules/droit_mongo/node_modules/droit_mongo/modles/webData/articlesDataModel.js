const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const articlesDataSchema = new Schema({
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

const ArticleDATA = mongoose.model('ArticleDATA', articlesDataSchema);
module.exports = ArticleDATA;