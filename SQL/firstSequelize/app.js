
require('dotenv').config();

const sequelize = require('./config/database');
const Student = require('./models/Student');

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('MySQL connected successfully!');

        await sequelize.sync();

        console.log('Student table created successfully!');
    } catch (error) {
        console.error('Error:', error.message);
    }
};

startServer();
