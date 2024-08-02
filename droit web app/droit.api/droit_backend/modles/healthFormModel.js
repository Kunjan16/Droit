const { DataTypes } = require("sequelize");
const { sequelize } = require("./dbDetails");

module.exports = (sequelize, DataTypes) => {
    const HealthForm = sequelize.define("HealthForm", {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        dob: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        residence: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        language: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        currentStatus: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        months: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        expected_date_delivery: {
            type: DataTypes.DATEONLY,
            allowNull: true,
        },
        consulting_doctor: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        hospital_name: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        medical_history: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            allowNull: true,
        },
        additional_comments: {
            type: DataTypes.TEXT,
            allowNull: true,
        }
    });
    
    return HealthForm;
}
