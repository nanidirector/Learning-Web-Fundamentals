
const sequelize = require('../config/sequelize');
const { User, Bus } = require('../models');

const insertSampleData = async () => {
    try {
        // Check database connection
        await sequelize.authenticate();
        console.log('Database connected!');

        // Insert 3 users
        const user1 = await User.create({
            name: 'Aarav Patil',
            email: 'aarav@example.com'
        });

        const user2 = await User.create({
            name: 'Priya Sharma',
            email: 'priya@example.com'
        });

        const user3 = await User.create({
            name: 'Rohan Deshmukh',
            email: 'rohan@example.com'
        });

        console.log('Users inserted:', user1.id, user2.id, user3.id);

        // Insert 2 buses
        const bus1 = await Bus.create({
            busNumber: 'MH12EF1234',
            totalSeats: 50,
            availableSeats: 35
        });

        const bus2 = await Bus.create({
            busNumber: 'MH14GH5678',
            totalSeats: 40,
            availableSeats: 8
        });

        console.log('Buses inserted:', bus1.id, bus2.id);

    } catch (error) {
        console.error('Error inserting sample data:', error);
    } finally {
        await sequelize.close();
    }
};

insertSampleData();
