const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const menuDataSchema = new Schema({
    genral: [
        {
            title: {
                type: String,
            },
            link: {
                type: String,
            },
            subtitle: [{
                title: {
                    type: String,
                    required: true
                },
                link: {
                    type: String,
                    required: true
                }
            }]
        }
    ]

});

const MenuDATA = mongoose.model('MenuDATA', menuDataSchema);
module.exports = MenuDATA;