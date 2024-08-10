const mongoose = require('mongoose');
const Schema = mongoose.Schema;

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

module.exports = mongoose.model('TestamonialsData', TestamonialsData);