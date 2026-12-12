
const express = require('express');
const cors = require('cors');

const app = express();

const studentRoutes = require('./routes/studentRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

// Global middleware
app.use(cors());
app.use(express.json({ limit: '10kb' }));

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Student Management API is running'
    });
});

// API routes
app.use('/students', studentRoutes);

// Handle unknown routes
app.use(notFound);

// Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;
