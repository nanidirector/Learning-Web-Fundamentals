const { User } = require('../models');

// Get all users
const getAllUsers = async () => {
    return await User.findAll({
        raw: true
    });
};

// Create a user
const createUser = async (name, email) => {
    const user = await User.create({
        name,
        email
    });

    return user;
};

// Update a user
const updateUser = async (id, name, email) => {
    const [affectedRows] = await User.update(
        {
            name,
            email
        },
        {
            where: { id }
        }
    );

    return affectedRows;
};

// Delete a user
const deleteUser = async (id) => {
    return await User.destroy({
        where: { id }
    });
};

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
};