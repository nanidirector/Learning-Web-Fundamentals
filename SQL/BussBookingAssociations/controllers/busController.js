const { Bus, Booking, User } = require("../models");

// POST /buses
exports.createBus = async (req, res, next) => {
    try {
        const {
            busNumber,
            totalSeats,
            availableSeats
        } = req.body;

        if (
            typeof busNumber !== "string" ||
            !busNumber.trim() ||
            !Number.isSafeInteger(totalSeats) ||
            !Number.isSafeInteger(availableSeats) ||
            totalSeats < 1 ||
            availableSeats < 0 ||
            availableSeats > totalSeats
        ) {
            return res.status(400).json({
                message: "Invalid bus number or seat capacity"
            });
        }

        const bus = await Bus.create({
            busNumber: busNumber.trim().toUpperCase(),
            totalSeats,
            availableSeats
        });

        return res.status(201).json(bus);

    } catch (error) {
        next(error);
    }
};

// GET /buses/:id/bookings
exports.getBusBookings = async (req, res, next) => {
    try {
        const busId = Number(req.params.id);

        if (!Number.isSafeInteger(busId) || busId < 1) {
            return res.status(400).json({
                message: "Invalid bus ID"
            });
        }

        const bus = await Bus.findByPk(busId);

        if (!bus) {
            return res.status(404).json({
                message: "Bus not found"
            });
        }

        const bookings = await Booking.findAll({
            where: { busId },

            attributes: ["id", "seatNumber"],

            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["name", "email"]
                }
            ],

            order: [["id", "ASC"]]
        });

        return res.status(200).json(bookings);

    } catch (error) {
        next(error);
    }
};