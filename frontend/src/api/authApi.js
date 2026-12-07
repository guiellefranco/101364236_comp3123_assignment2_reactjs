import api from './axios';

// Register a new user
export const signup = (userData) => {
    return api.post('/user/signup', userData);
};

// Authenticate an existing user
export const login = (credentials) => {
    return api.post('/user/login', credentials);
};