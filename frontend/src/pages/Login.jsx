import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuth from '../context/useAuth';
import getApiError from '../utils/apiError';

export default function Login() {
    const { login, sessionMessage } = useAuth();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (!email.trim() || !password) {
            setError('Email and password are required.');
            return;
        }

        try {
            setLoading(true);
            await login({ email: email.trim(), password });
        } catch (err) {
            setError(getApiError(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="brand">Employee Management</div>
                <h1>Welcome back</h1>
                <p className="muted">Log in to manage your employees.</p>

                {location.state?.message && (
                    <div className="success-message" role="status">
                        {location.state.message}
                    </div>
                )}

                {(error || sessionMessage) && (
                    <div className="error-message" role="alert">
                        {error || sessionMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />

                    <button
                        className="btn btn-primary full-width"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
            </section>
        </main>
    );
}