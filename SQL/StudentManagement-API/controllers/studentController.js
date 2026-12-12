
const studentService = require('../services/studentService');
const asyncHandler = require('../utils/asyncHandler');

// CREATE STUDENT
const createStudent = asyncHandler(async (req, res) => {
    const { name, email, age } = req.body;

    const student = await studentService.createStudent(
        name,
        email,
        age
    );

    res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: student
    });
});

// GET ALL STUDENTS
const getAllStudents = asyncHandler(async (req, res) => {
    const students = await studentService.getAllStudents();

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
});

// GET STUDENT BY ID
const getStudentById = asyncHandler(async (req, res) => {
    const student = await studentService.getStudentById(
        Number(req.params.id)
    );

    res.status(200).json({
        success: true,
        message: 'Student retrieved successfully',
        data: student
    });
});

// UPDATE STUDENT
const updateStudent = asyncHandler(async (req, res) => {
    const { name, email, age } = req.body;

    const student = await studentService.updateStudent(
        Number(req.params.id),
        name,
        email,
        age
    );

    res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: student
    });
});

// DELETE STUDENT
const deleteStudent = asyncHandler(async (req, res) => {
    await studentService.deleteStudent(
        Number(req.params.id)
    );

    res.status(200).json({
        success: true,
        message: 'Student deleted successfully'
    });
});

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};
