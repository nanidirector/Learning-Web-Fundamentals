
const busService = require('../Services/busService');

// POST /buses
const createBus = async (req, res) => {
    try {
        const { busNumber, totalSeats, availableSeats } = req.body;

        if (!busNumber || totalSeats == null || availableSeats == null) {
            return res.status(400).json({
                success: false,
                message: 'Bus number, total seats and available seats are required'
            });
        }

        if (
            !Number.isInteger(totalSeats) ||
            !Number.isInteger(availableSeats) ||
            totalSeats <= 0 ||
            availableSeats < 0 ||
            availableSeats > totalSeats
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid seat values'
            });
        }

        const bus = await busService.createBus({
            busNumber,
            totalSeats,
            availableSeats
        });

        return res.status(201).json({
            success: true,
            message: 'Bus created successfully',
            data: bus
        });

    } catch (error) {
        console.error('Error creating bus:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// GET /buses/available/:seats
const getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        if (!Number.isInteger(seats) || seats < 0) {
            return res.status(400).json({
                success: false,
                message: 'Seats must be a non-negative integer'
            });
        }

        const buses = await busService.getAvailableBuses(seats);

        return res.status(200).json({
            success: true,
            count: buses.length,
            data: buses
        });

    } catch (error) {
        console.error('Error fetching buses:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createBus,
    getAvailableBuses
};
