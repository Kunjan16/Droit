import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const CompanyData = new Schema({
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

export default model('CompanyData', CompanyData);