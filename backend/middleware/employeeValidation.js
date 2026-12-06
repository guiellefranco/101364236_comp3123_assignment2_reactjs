const { body, validationResult } = require('express-validator');

// Return validation errors in JSON format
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

// Create validation rules for adding or updating employees
const employeeRules = (isUpdate = false) => {
    const field = (name) => {
        const rule = body(name);
        return isUpdate ? rule.optional() : rule;
    };

    return [
        field('first_name')
            .isString()
            .bail()
            .trim()
            .notEmpty()
            .withMessage('First name is required'),

        field('last_name')
            .isString()
            .bail()
            .trim()
            .notEmpty()
            .withMessage('Last name is required'),

        field('email')
            .isString()
            .bail()
            .trim()
            .isEmail()
            .withMessage('Enter a valid email address')
            .bail()
            .toLowerCase(),

        field('gender')
            .isString()
            .bail()
            .trim()
            .notEmpty()
            .withMessage('Gender is required'),

        field('salary')
            .custom(value => {
                if (typeof value !== 'number' &&
                    typeof value !== 'string') {
                    throw new Error('Salary must be a number');
                }
                return true;
            })
            .bail()
            .isFloat({ min: 0 })
            .withMessage('Salary must be a non-negative number')
            .toFloat(),

        field('department')
            .isString()
            .bail()
            .trim()
            .notEmpty()
            .withMessage('Department is required'),

        field('position')
            .isString()
            .bail()
            .trim()
            .notEmpty()
            .withMessage('Position is required'),

        field('date_of_joining')
            .isString()
            .bail()
            .isISO8601({ strict: true })
            .withMessage('Enter a valid joining date')
            .toDate(),

        validateRequest
    ];
};

const addEmployeeValidation = employeeRules();
const updateEmployeeValidation = employeeRules(true);

module.exports = {
    addEmployeeValidation,
    updateEmployeeValidation
};