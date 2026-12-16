const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Bus = sequelize.define("Bus", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    busNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: true
        }
    },

    totalSeats: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isInt: true,
            min: 1
        }
    },

    availableSeats: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isInt: true,
            min: 0
        }
    }
}, {
    tableName: "buses",
    timestamps: true,

    validate: {
        validSeatCapacity() {
            if (this.availableSeats > this.totalSeats) {
                throw new Error(
                    "Available seats cannot exceed total seats"
                );
            }
        }
    }
});

module.exports = Bus;