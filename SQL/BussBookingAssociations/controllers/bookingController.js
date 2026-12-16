const {
    sequelize,
    User,
    Bus,
    Booking
} = require("../models");

exports.createBooking = async (req, res, next) => {
    try {
        const { userId, busId, seatNumber } = req.body;

        const validInput = [userId, busId, seatNumber]
            .every(value =>
                Number.isSafeInteger(value) && value > 0
            );

        if (!validInput) {
            return res.status(400).json({
                message: "Valid userId, busId and seatNumber are required"
            });
        }

        const booking = await sequelize.transaction(
            async (transaction) => {

                const user = await User.findByPk(userId, {
                    transaction
                });

                if (!user) {
                    throw Object.assign(
                        new Error("User not found"),
                        { statusCode: 404 }
                    );
                }

                const bus = await Bus.findByPk(busId, {
                    transaction,
                    lock: transaction.LOCK.UPDATE
                });

                if (!bus) {
                    throw Object.assign(
                        new Error("Bus not found"),
                        { statusCode: 404 }
                    );
                }

                if (seatNumber > bus.totalSeats) {
                    throw Object.assign(
                        new Error("Invalid seat number"),
                        { statusCode: 400 }
                    );
                }

                if (bus.availableSeats <= 0) {
                    throw Object.assign(
                        new Error("No seats available"),
                        { statusCode: 409 }
                    );
                }

                const existingBooking = await Booking.findOne({
                    where: {
                        busId,
                        seatNumber
                    },
                    transaction
                });

                if (existingBooking) {
                    throw Object.assign(
                        new Error("Seat is already booked"),
                        { statusCode: 409 }
                    );
                }

                const newBooking = await Booking.create({
                    userId,
                    busId,
                    seatNumber
                }, {
                    transaction
                });

                await bus.decrement("availableSeats", {
                    by: 1,
                    transaction
                });

                return newBooking;
            }
        );

        return res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        next(error);
    }
};