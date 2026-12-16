const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Comment = sequelize.define("Comment", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    blogId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    content: {
        type: DataTypes.STRING(1000),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    }
}, {
    tableName: "comments",
    timestamps: true
});

module.exports = Comment;