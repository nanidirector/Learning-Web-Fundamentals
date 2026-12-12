
const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    amountPaid: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    paymentStatus: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'Payments',
    timestamps: false
});

module.exports = Payment;
