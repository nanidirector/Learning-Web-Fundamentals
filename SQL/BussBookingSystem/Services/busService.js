const db = require('../config/db');

// Create a new bus
const createBus = async (busNumber, totalSeats, availableSeats) => {
    const sql = `
        INSERT INTO Buses (busNumber, totalSeats, availableSeats)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.query(sql, [
        busNumber,
        totalSeats,
        availableSeats
    ]);

    return result.insertId;
};

// Get buses with more than the specified available seats
const getAvailableBuses = async (seats) => {
    const sql = 'SELECT * FROM Buses WHERE availableSeats > ?';

    const [buses] = await db.query(sql, [seats]);

    return buses;
};

module.exports = {
    createBus,
    getAvailableBuses
};