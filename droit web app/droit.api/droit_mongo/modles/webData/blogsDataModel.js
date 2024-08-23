import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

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

const BLOGSDATA = model('BLOGSDATA', blogsDataSchema);
export default BLOGSDATA;