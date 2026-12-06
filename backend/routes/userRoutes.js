// User routes for handling signup and login requests
const express = require('express');
const router = express.Router();

const { signup, login } = require('../controllers/userController');
const authLimiter = require('../middleware/rateLimitMiddleware');

const {
    signupValidation,
    loginValidation
} = require('../middleware/userValidation');

// Apply rate limiting and input validation
router.post('/signup', authLimiter, signupValidation, signup);
router.post('/login', authLimiter, loginValidation, login);

module.exports = router;