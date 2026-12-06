const winston = require('winston');
const path = require('path');

// Configure logging format
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.Console()
    ]
});

// Store log files locally outside the Vercel environment
if (!process.env.VERCEL) {
    logger.add(new winston.transports.File({
        filename: path.join(__dirname, '../logs/error.log'),
        level: 'error'
    }));

    logger.add(new winston.transports.File({
        filename: path.join(__dirname, '../logs/combined.log')
    }));
}

module.exports = logger;