import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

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
                },
                link: {
                    type: String,
                }
            }]
        }
    ]

});

const MenuDATA = model('MenuDATA', menuDataSchema);
export default MenuDATA;