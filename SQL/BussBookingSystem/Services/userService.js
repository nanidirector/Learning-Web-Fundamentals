
const db = require('../config/db');

// Get all users
const getAllUsers = async () => {
    const [users] = await db.query('SELECT * FROM Users');
    return users;
};

// Create user
const createUser = async (name, email) => {
    const sql = 'INSERT INTO Users (name, email) VALUES (?, ?)';
    const [result] = await db.query(sql, [name, email]);

    return result.insertId;
};

// Update user
const updateUser = async (id, name, email) => {
    const sql = 'UPDATE Users SET name = ?, email = ? WHERE id = ?';
    const [result] = await db.query(sql, [name, email, id]);

    return result.affectedRows;
};

// Delete user
const deleteUser = async (id) => {
    const sql = 'DELETE FROM Users WHERE id = ?';
    const [result] = await db.query(sql, [id]);

    return result.affectedRows;
};

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
};
