
const { Bus } = require('../models');
const { Op } = require('sequelize');

// Create a bus
const createBus = async (busData) => {
    const bus = await Bus.create(busData);
    return bus;
};

// Get buses with available seats greater than the given number
const getAvailableBuses = async (seats) => {
    const buses = await Bus.findAll({
        where: {
            availableSeats: {
                [Op.gt]: seats
            }
        },
        raw: true
    });

    return buses;
};

module.exports = {
    createBus,
    getAvailableBuses
};
