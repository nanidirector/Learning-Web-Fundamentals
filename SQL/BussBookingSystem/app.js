const express = require('express');

const { sequelize } = require('./models');

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Bus Booking System API is running');
});

// User routes
app.use('/users', userRoutes);

// Bus routes
app.use('/buses', busRoutes);

// Start server
const startServer = async () => {
    try {
        await sequelize.authenticate();

        console.log('Sequelize connected successfully!');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
};

startServer();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Bus Booking System API is running');
});

app.use('/users',userRoutes);
app.use('/buses', busRoutes);
// // Insert a new user
// app.post('/users', async (req, res) => {
//     try {
//         const { name, email } = req.body;

//         // Validate input
//         if (!name || !email) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Name and email are required'
//             });
//         }

//         const sql = 'INSERT INTO Users (name, email) VALUES (?, ?)';

//         const [result] = await db.query(sql, [name, email]);

//         console.log('User inserted successfully:', result.insertId);

//         res.status(201).json({
//             success: true,
//             message: 'User created successfully',
//             userId: result.insertId
//         });

//     } catch (error) {
//         console.error('Error inserting user:', error.message);

//         res.status(500).json({
//             success: false,
//             message: 'Internal server error'
//         });
//     }
// });
// app.get('/users', async (req, res) => {
//     try {
//         const sql = 'SELECT * FROM Users';

//         const [users] = await db.query(sql);

//         console.log('Users retrieved successfully');

//         res.status(200).json({
//             success: true,
//             data: users
//         });

//     } catch (error) {
//         console.error('Error fetching users:', error.message);

//         res.status(500).json({
//             success: false,
//             message: 'Internal server error'
//         });
//     }
// });
// app.put('/users/:id', async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { name, email } = req.body;

//         if (!name || !email) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Name and email are required'
//             });
//         }

//         const sql = 'UPDATE Users SET name = ?, email = ? WHERE id = ?';
//         const [result] = await db.query(sql, [name, email, id]);

//         if (result.affectedRows === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         console.log('User updated successfully:', id);

//         res.status(200).json({
//             success: true,
//             message: 'User updated successfully'
//         });

//     } catch (error) {
//         console.error('Error updating user:', error.message);

//         res.status(500).json({
//             success: false,
//             message: 'Internal server error'
//         });
//     }
// });
// app.delete('/users/:id', async (req, res) => {
//     try {
//         const { id } = req.params;

//         const sql = 'DELETE FROM Users WHERE id = ?';
//         const [result] = await db.query(sql, [id]);

//         if (result.affectedRows === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         console.log('User deleted successfully:', id);

//         res.status(200).json({
//             success: true,
//             message: 'User deleted successfully'
//         });

//     } catch (error) {
//         console.error('Error deleting user:', error.message);

//         res.status(500).json({
//             success: false,
//             message: 'Internal server error'
//         });
//     }
// });

// // Database connection test
// db.query('SELECT 1')
//     .then(() => {
//         console.log('MySQL connected successfully!');
//     })
//     .catch((err) => {
//         console.error('MySQL connection failed:', err.message);
//     });


