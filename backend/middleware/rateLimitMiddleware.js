const { rateLimit } = require('express-rate-limit');

// Limit repeated authentication requests
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        message: 'Too many authentication attempts. Please try again later.'
    }
});

module.exports = authLimiter;