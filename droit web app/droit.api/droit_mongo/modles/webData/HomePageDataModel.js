const mongoose = require('mongoose');
const Schema = mongoose.Schema;


// Define the main schema
const homeDataSchema = new Schema({
    // Hero Section
    heroSection: {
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
    },
    // About Us Section
    aboutUsSection: {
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
        cards: [
            {
                title: {
                    type: String,
                    required: true,
                },
                description:{
                    type: String,
                    required: true,
                    trim: true,
                }
            }
        ],
    },
    whyChooseDroit : {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        cards: [
            {
                title: {
                    type: String,
                    required: true,
                },
                description:{
                    type: String,
                    required: true,
                    trim: true,
                }
            }
        ],
    },
    wellnessInsights: {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        cards: [
            {
                title: {
                    type: String,
                    required: true,
                },
                description:{
                    type: String,
                    required: true,
                    trim: true,
                },
                buttonLink: {
                    type: String,
                }
            }
        ],
    }
});

// Create the model
const HomeData = mongoose.model('HomePageData', homeDataSchema);

module.exports = HomeData;
