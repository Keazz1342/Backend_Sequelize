const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AttendanceRecord = sequelize.define("AttendanceRecord", {
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = AttendanceRecord;