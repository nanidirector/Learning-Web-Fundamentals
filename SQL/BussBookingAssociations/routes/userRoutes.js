const express = require("express");

const {
    createUser,
    getUserBookings
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);

router.get("/:id/bookings", getUserBookings);

module.exports = router;