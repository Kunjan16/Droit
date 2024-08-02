const { Sequelize, DataTypes } = require("sequelize");

module.exports = (sequelize,DataTypes)=>{
    const User = sequelize.define(
        "userData",{
            name:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            email:{
                type: DataTypes.STRING,
                allowNull: false,
                unique: true, 
            },
            password:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            is_verified: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
            },
        }
    );
    return User;
}