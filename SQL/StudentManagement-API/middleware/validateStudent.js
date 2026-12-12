
const { body, param, validationResult } = require('express-validator');

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });
    }

    next();
};

const validateStudent = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ max: 100 })
        .withMessage('Name cannot exceed 100 characters'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please provide a valid email')
        .isLength({ max: 150 })
        .withMessage('Email cannot exceed 150 characters'),

    body('age')
        .notEmpty()
        .withMessage('Age is required')
        .isInt({ min: 1, max: 120 })
        .withMessage('Age must be an integer between 1 and 120')
        .toInt(),

    validateRequest
];

const validateId = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('Student ID must be a positive integer')
        .toInt(),

    validateRequest
];

module.exports = {
    validateStudent,
    validateId
};
