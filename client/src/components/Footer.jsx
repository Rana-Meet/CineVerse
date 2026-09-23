import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-brand">
                <Link to="/" className="logo">
                    Movie<span>Hub</span>
                </Link>
                <p>Your world of movies, ratings, and reviews.</p>
            </div>

            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/movies">Movies</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
            </div>

            <p className="copyright">
                © {new Date().getFullYear()} MovieHub. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;