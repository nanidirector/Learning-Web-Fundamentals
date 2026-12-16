const { User, Booking, Bus } = require("../models");

// POST /users
exports.createUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim()
        ) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase()
        });

        return res.status(201).json(user);

    } catch (error) {
        next(error);
    }
};

// GET /users/:id/bookings
exports.getUserBookings = async (req, res, next) => {
    try {
        const userId = Number(req.params.id);

        if (!Number.isSafeInteger(userId) || userId < 1) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const bookings = await Booking.findAll({
            where: { userId },

            attributes: ["id", "seatNumber"],

            include: [
                {
                    model: Bus,
                    as: "bus",
                    attributes: ["busNumber"]
                }
            ],

            order: [["id", "ASC"]]
        });

        return res.status(200).json(bookings);

    } catch (error) {
        next(error);
    }
};