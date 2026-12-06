const logger = require('../utils/logger');

// Handle requests to nonexistent endpoints
const notFound = (req, res, next) => {
    res.status(404).json({
        message: 'Requested endpoint not found.'
    });
};

// Handle application errors centrally
const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || err.status || 500;

    logger.error('Application error', {
        method: req.method,
        path: req.path,
        status: statusCode,
        errorType: err.name
    });

    res.status(statusCode).json({
        message: statusCode >= 500
            ? 'Internal server error. Please try again later.'
            : err.type === 'entity.parse.failed'
                ? 'Invalid JSON request.'
                : 'Unable to process the request.'
    });
};

module.exports = { notFound, errorHandler };