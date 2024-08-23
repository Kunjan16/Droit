import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const TestamonialsData = new Schema({
    data: [
        {
            title: {
                type: String,
                required: true,
            },
            description: {
                type: String,
                required: true,
                trim: true,
            },
        }
    ]
});

export default model('TestamonialsData', TestamonialsData);