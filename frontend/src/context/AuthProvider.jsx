import { useState, useEffect } from 'react';
import AuthContext from './AuthContext';
import { login as loginRequest } from '../api/authApi';

export default function AuthProvider({ children }) {
    // Restore the existing session when the page refreshes
    const [token, setToken] = useState(() => {
        return localStorage.getItem('token');
    });

    const [sessionMessage, setSessionMessage] = useState('');

    // Authenticate the user and store the JWT
    const login = async (credentials) => {
        const response = await loginRequest(credentials);
        const receivedToken = response.data.token;

        if (!receivedToken) {
            throw new Error('Authentication token was not received.');
        }

        localStorage.setItem('token', receivedToken);
        setToken(receivedToken);
        setSessionMessage('');

        return response.data;
    };

    // Remove the current authentication session
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setSessionMessage('');
    };

    // Listen for expired or invalid sessions from Axios
    useEffect(() => {
        const handleSessionExpired = () => {
            localStorage.removeItem('token');
            setToken(null);
            setSessionMessage(
                'Your session has expired. Please log in again.'
            );
        };

        window.addEventListener(
            'session-expired',
            handleSessionExpired
        );

        return () => {
            window.removeEventListener(
                'session-expired',
                handleSessionExpired
            );
        };
    }, []);

    return (
        <AuthContext.Provider
            value={{
                token,
                isAuthenticated: Boolean(token),
                sessionMessage,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}