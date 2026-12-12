const sequelize = require('../config/sequelize');
const { User, Bus } = require('../models');

const fetchData = async () => {
    try {
        await sequelize.authenticate();

        // Fetch all users
        const users = await User.findAll();
        console.log('All Users:', users);

        // Fetch buses with more than 10 available seats
        const buses = await Bus.findAll({
            where: {
                availableSeats: {
                    [require('sequelize').Op.gt]: 10
                }
            }
        });

        console.log('Available Buses:', buses);

    } catch (error) {
        console.error('Error fetching data:', error);
    } finally {
        await sequelize.close();
    }
};

fetchData();