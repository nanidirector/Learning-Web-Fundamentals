const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Expense = sequelize.define(
    "Expense",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                isDecimal: true,
                min: 0.01
            }
        },

        description: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },

        category: {
            type: DataTypes.ENUM(
                "Food",
                "Transport",
                "Shopping",
                "Entertainment",
                "Bills",
                "Other"
            ),
            allowNull: false
        }
    },
    {
        tableName: "expenses",
        timestamps: true
    }
);

module.exports = Expense;