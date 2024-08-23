import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

const SpecializationDataModel = new Schema({
    specialization: [
        {
            name: {
                type: String,
                required: true,
            },
            imgTitle: {
                type: String,
                required: true,
            },
            imgDescription: {
                type: String,
                trim: true,
            },
            title: {
                type: String,
                required: true,
            },
            description: {
                type: String,
                required: true,
                trim: true,
            },
            buttonName: {
                type: String,
                required: true,
            },
            buttonLink: {
                type: String,
                required: true,
            },
            subTitle: {
                type: String,
                required: true,
            },
            subDescription: {
                type: String,
                required: true,
                trim: true,
            },
            chooseUs: [
                {
                    title: {
                        type: String,
                        required: true,
                    },
                    description: [{
                        type: String,
                        required: true,
                        trim: true,
                    }]
                }
            ],
            servicesTitle: {
                type: String,
                required: true,
            },
            servicesName: [
                {
                    type: String,
                    required: true,
                }
            ],
            serviceBookButtonName: {
                type: String,
                required: true,
            },
            serviceBookButtonLink: {
                type: String,
                required: true,
            },
        }
    ]
});

const SpecializationModel = model('SpecializationData', SpecializationDataModel);

export default SpecializationModel;
