// User routes for handling signup and login requests
const express = require('express');
const router = express.Router();

const { signup, login } = require('../controllers/userController');
const authLimiter = require('../middleware/rateLimitMiddleware');

// Apply rate limiting to authentication endpoints
router.post('/signup', authLimiter, signup);
router.post('/login', authLimiter, login);

module.exports = router;