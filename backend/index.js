// Sets up express server and connects to MongoDB database
require('dotenv').config();

const express = require('express');

const helmet = require('helmet');
const cors = require('cors');

const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const logger = require('./utils/logger');
const requestLogger = require('./middleware/requestLogger');

const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const mongoose = require('mongoose');

const app = express();

// Log API requests
app.use(requestLogger);

// Configure secure HTTP response headers
app.use(helmet());

// Restrict cross-origin requests to the allowed frontend
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse incoming JSON requests
app.use(express.json());

// Test endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Employee Management API is running!'
    });
});

// Health-check endpoint
app.get('/health', (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        status: isConnected ? 'healthy' : 'unhealthy',
        database: isConnected ? 'connected' : 'disconnected',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// User routes
app.use('/api/v1/user', userRoutes);

// Employee routes
app.use('/api/v1/emp', employeeRoutes);

// Handle nonexistent routes
app.use(notFound);

// Centralized error handling
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    if (require.main === module) {
        app.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`);
        });
    }
};

startServer();

module.exports = app;