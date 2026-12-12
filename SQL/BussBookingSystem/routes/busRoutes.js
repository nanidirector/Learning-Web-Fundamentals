
const express = require('express');
const router = express.Router();

const busController = require('../controller/busController');

// Create a bus
router.post('/', busController.createBus);

// Get buses by available seats
router.get('/available/:seats', busController.getAvailableBuses);

module.exports = router;
