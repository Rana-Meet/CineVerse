
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main className="page-container inner-page empty-state">
            <span className="hero-label">404 ERROR</span>

            <h1>Page Not Found</h1>

            <p>The page you're looking for doesn't exist.</p>

            <Link to="/" className="primary-button">
                Return Home
            </Link>
        </main>
    );
}

export default NotFound;