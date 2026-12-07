import axios from 'axios';

// Create a centralized Axios instance
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
});

// Attach the JWT token to outgoing requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle invalid or expired authentication sessions
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || '';

        const isAuthRequest =
            requestUrl === '/user/login' ||
            requestUrl === '/user/signup';

        if (status === 401 && !isAuthRequest) {
            localStorage.removeItem('token');

            window.dispatchEvent(new Event('session-expired'));
        }

        return Promise.reject(error);
    }
);

export default api;