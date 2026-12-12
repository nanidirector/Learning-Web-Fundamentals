
const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');

const {
    validateStudent,
    validateId
} = require('../middleware/validateStudent');

// CREATE
router.post('/', validateStudent, studentController.createStudent);

// READ ALL
router.get('/', studentController.getAllStudents);

// READ ONE
router.get('/:id', validateId, studentController.getStudentById);

// UPDATE
router.put('/:id', validateId, validateStudent, studentController.updateStudent);

// DELETE
router.delete('/:id', validateId, studentController.deleteStudent);

module.exports = router;
