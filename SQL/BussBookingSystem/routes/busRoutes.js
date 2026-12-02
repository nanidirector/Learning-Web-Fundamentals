const express = require('express');
const router = express.Router();

const busController = require('../controller/busController');

// POST /buses
router.post('/', busController.createBus);

// GET /buses/available/:seats
router.get('/available/:seats', busController.getAvailableBuses);

module.exports = router;