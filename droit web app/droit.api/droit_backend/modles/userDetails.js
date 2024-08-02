const { Sequelize, DataTypes } = require("sequelize");

module.exports = (sequelize,DataTypes)=>{
    const UserDetails = sequelize.define(
        "userDetails",{
            dob:{
                type: DataTypes.DATEONLY,
                allowNull: false, 
            },
            cityOfResidence:{
                type: DataTypes.STRING,
                allowNull: false, 
            },
            gender:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            userId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            }
        }
    );
    return UserDetails;
}