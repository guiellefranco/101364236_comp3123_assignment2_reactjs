const mongoose = require('mongoose');
const logger = require('../utils/logger');

let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(process.env.MONGODB_URI)
            .then(() => {
                logger.info('MongoDB Atlas connected successfully');
                return mongoose.connection;
            })
            .catch(error => {
                connectionPromise = null;
                logger.error('MongoDB connection failed');
                throw error;
            });
    }

    return connectionPromise;
};

module.exports = connectDB;