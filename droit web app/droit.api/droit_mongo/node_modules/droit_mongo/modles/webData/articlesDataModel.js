import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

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

const ArticleDATA = model('ArticleDATA', articlesDataSchema);
export default ArticleDATA;