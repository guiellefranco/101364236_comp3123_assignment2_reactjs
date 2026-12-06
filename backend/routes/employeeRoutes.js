// Connect employee controller functions to routes
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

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

// Add new employee
router.post('/employees', addEmployeeValidation, addEmployee);

// Search employees by department or position
router.get('/employees/search', searchEmployees);

// Get employee by ID
router.get('/employees/:eid', getEmployeeById);

// Update/Edit employee
router.put('/employees/:eid', updateEmployeeValidation, updateEmployee);

// Delete employee
router.delete('/employees', deleteEmployee);

module.exports = router;