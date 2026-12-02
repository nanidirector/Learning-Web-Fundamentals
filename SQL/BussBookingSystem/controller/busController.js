const busService = require('../Services/busService');

// POST /buses - Create a new bus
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
            !Number.isInteger(Number(totalSeats)) ||
            !Number.isInteger(Number(availableSeats)) ||
            Number(totalSeats) <= 0 ||
            Number(availableSeats) < 0 ||
            Number(availableSeats) > Number(totalSeats)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid seat counts'
            });
        }

        const busId = await busService.createBus(
            busNumber,
            Number(totalSeats),
            Number(availableSeats)
        );

        res.status(201).json({
            success: true,
            message: 'Bus created successfully',
            busId
        });

    } catch (error) {
        console.error('Error creating bus:', error.message);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// GET /buses/available/:seats - Find available buses
const getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        if (!Number.isInteger(seats) || seats < 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid seat count'
            });
        }

        const buses = await busService.getAvailableBuses(seats);

        res.status(200).json({
            success: true,
            data: buses
        });

    } catch (error) {
        console.error('Error fetching buses:', error.message);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createBus,
    getAvailableBuses
};