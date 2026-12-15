
const User = require('../models/User');

// POST: Register a new user
const createUser = async (req, res) => {
    try {
        const { username, email, phone } = req.body;

        if (!username || !email || !phone) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const newUser = await User.create({
            username,
            email,
            phone
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: newUser
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                success: false,
                message: 'Email already registered'
            });
        }

        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user data',
                errors: error.errors.map(err => err.message)
            });
        }

        console.error('Create user error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// GET: Retrieve all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();

        return res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {
        console.error('Fetch users error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch users'
        });
    }
};

// DELETE: Delete a user by ID
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID'
            });
        }

        const deletedRows = await User.destroy({
            where: { id }
        });

        if (deletedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {
        console.error('Delete user error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to delete user'
        });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    deleteUser
};
