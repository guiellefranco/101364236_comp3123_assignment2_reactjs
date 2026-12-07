import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function ProtectedRoute() {
    const { isAuthenticated } = useAuth();

    // Redirect unauthenticated users to the login page
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Render protected pages for authenticated users
    return <Outlet />;
}