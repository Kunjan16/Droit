const { DataTypes } = require("sequelize");
const { sequelize } = require("./dbDetails");

module.exports = (sequelize,DataTypes) => {
    const UserQuery = sequelize.define(
        "UserQueryDetails",{
            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            phone:{
                type: DataTypes.BIGINT,
                allowNull: false,
            },
            type_of_service: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: false,
            },
            medical_histor: {
                type: DataTypes.TEXT,
            },
        }
    )
    return UserQuery;
}