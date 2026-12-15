
const express = require('express');
const path = require('path');

const sequelize = require('./config/database');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3010;


// Middleware
app.use(express.json());

const userRoutes = require('./routes/userRoutes');

app.use('/users', userRoutes);


// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Database connection and server startup
const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('MySQL connected successfully!');

        await sequelize.sync();
        console.log('Database models synchronized!');

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Unable to start application:', error);
        process.exit(1);
    }
};

startServer();
