// Connect employee controller functions to routes
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const uploadProfilePicture = require('../middleware/uploadMiddleware');

const {
    addEmployeeValidation,
    updateEmployeeValidation
} = require('../middleware/employeeValidation');

const {
    getEmployees,
    addEmployee,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
    searchEmployees
} = require('../controllers/employeeController');

// All employee routes require authentication
router.use(authMiddleware);

// Get all employees
router.get('/employees', getEmployees);

// Add employee with optional profile picture
router.post(
    '/employees',
    uploadProfilePicture,
    addEmployeeValidation,
    addEmployee
);

// Search employees
router.get('/employees/search', searchEmployees);

// Get employee by ID
router.get('/employees/:eid', getEmployeeById);

// Update employee with optional profile picture
router.put(
    '/employees/:eid',
    uploadProfilePicture,
    updateEmployeeValidation,
    updateEmployee
);

// Delete employee
router.delete('/employees', deleteEmployee);

module.exports = router;