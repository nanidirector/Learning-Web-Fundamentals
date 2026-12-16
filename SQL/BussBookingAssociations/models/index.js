const sequelize = require("../config/database");

const User = require("./User");
const Bus = require("./Bus");
const Booking = require("./Booking");

// User and Booking: One-to-Many

User.hasMany(Booking, {
    foreignKey: "userId",
    as: "bookings",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
});

Booking.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
});

// Bus and Booking: One-to-Many

Bus.hasMany(Booking, {
    foreignKey: "busId",
    as: "bookings",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
});

Booking.belongsTo(Bus, {
    foreignKey: "busId",
    as: "bus",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
});

module.exports = {
    sequelize,
    User,
    Bus,
    Booking
};