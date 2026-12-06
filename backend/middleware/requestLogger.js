const logger = require('../utils/logger');

// Log incoming API requests and response details
const requestLogger = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        const details = {
            method: req.method,
            path: req.path,
            status: res.statusCode,
            duration: `${duration}ms`
        };

        if (res.statusCode >= 500) {
            logger.error('HTTP request failed', details);
        } else if (res.statusCode >= 400) {
            logger.warn('HTTP request warning', details);
        } else {
            logger.info('HTTP request completed', details);
        }
    });

    next();
};

module.exports = requestLogger;