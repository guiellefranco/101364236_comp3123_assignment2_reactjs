import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function Navbar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <header className="navbar">
            <Link className="navbar-brand" to="/employees">
                Employee Management
            </Link>

            <nav className="nav-links">
                <Link to="/employees">Employees</Link>

                <button
                    className="btn btn-outline"
                    onClick={handleLogout}
                >
                    Log Out
                </button>
            </nav>
        </header>
    );
}