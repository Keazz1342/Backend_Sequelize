const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Author = sequelize.define("Author", {
    name: DataTypes.STRING,
    birthYear: DataTypes.INTEGER
});

module.exports = Author;