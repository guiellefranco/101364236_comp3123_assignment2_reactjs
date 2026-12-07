import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function PublicRoute() {
    const { isAuthenticated } = useAuth();

    // Prevent logged-in users from accessing login or signup
    if (isAuthenticated) {
        return <Navigate to="/employees" replace />;
    }

    return <Outlet />;
}