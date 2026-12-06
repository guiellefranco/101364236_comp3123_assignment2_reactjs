const { body, validationResult } = require('express-validator');

// Return validation errors in a consistent JSON format
const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });
    }

    next();
};

// Validate signup input
const signupValidation = [
    body('username')
        .isString()
        .withMessage('Username must be a string')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('Username is required'),

    body('email')
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage('Enter a valid email address')
        .bail()
        .toLowerCase(),

    body('password')
        .isString()
        .withMessage('Password must be a string')
        .bail()
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters')
        .bail()
        .custom(value => {
            if (Buffer.byteLength(value, 'utf8') > 72) {
                throw new Error('Password must not exceed 72 bytes');
            }
            return true;
        }),

    validateRequest
];

// Validate login input
const loginValidation = [
    body('email')
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage('Enter a valid email address')
        .bail()
        .toLowerCase(),

    body('password')
        .isString()
        .bail()
        .notEmpty()
        .withMessage('Password is required'),

    validateRequest
];

module.exports = {
    signupValidation,
    loginValidation
};