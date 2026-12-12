
const { pool } = require('../config/db');
const AppError = require('../utils/AppError');

// CREATE STUDENT
const createStudent = async (name, email, age) => {
    console.log('[DB] INSERT student:', email);

    const query = `
        INSERT INTO students (name, email, age)
        VALUES (?, ?, ?)
    `;

    const [result] = await pool.execute(query, [name, email, age]);

    return {
        id: result.insertId,
        name,
        email,
        age
    };
};

// GET ALL STUDENTS
const getAllStudents = async () => {
    console.log('[DB] SELECT all students');

    const query = 'SELECT * FROM students ORDER BY id ASC';

    const [students] = await pool.execute(query);

    return students;
};

// GET STUDENT BY ID
const getStudentById = async (id) => {
    console.log('[DB] SELECT student:', id);

    const query = 'SELECT * FROM students WHERE id = ?';

    const [students] = await pool.execute(query, [id]);

    if (students.length === 0) {
        throw new AppError('Student not found', 404);
    }

    return students[0];
};

// UPDATE STUDENT
const updateStudent = async (id, name, email, age) => {
    console.log('[DB] UPDATE student:', id);

    const query = `
        UPDATE students
        SET name = ?, email = ?, age = ?
        WHERE id = ?
    `;

    const [result] = await pool.execute(
        query,
        [name, email, age, id]
    );

    if (result.affectedRows === 0) {
        throw new AppError('Student not found', 404);
    }

    return getStudentById(id);
};

// DELETE STUDENT
const deleteStudent = async (id) => {
    console.log('[DB] DELETE student:', id);

    const query = 'DELETE FROM students WHERE id = ?';

    const [result] = await pool.execute(query, [id]);

    if (result.affectedRows === 0) {
        throw new AppError('Student not found', 404);
    }

    return true;
};

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};
