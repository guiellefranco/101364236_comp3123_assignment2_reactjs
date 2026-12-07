import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <main>
            <h1>404 - Page Not Found</h1>
            <p>The requested page does not exist.</p>
            <Link to="/">Return to Home</Link>
        </main>
    );
}