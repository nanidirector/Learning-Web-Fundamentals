const express = require("express");

const {
    createBus,
    getBusBookings
} = require("../controllers/busController");

const router = express.Router();

router.post("/", createBus);

router.get("/:id/bookings", getBusBookings);

module.exports = router;