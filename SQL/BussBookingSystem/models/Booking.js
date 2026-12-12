
const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Booking = sequelize.define('Booking', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    seatNumber: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'Bookings',
    timestamps: false
});

module.exports = Booking;
