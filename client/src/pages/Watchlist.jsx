import { Link } from "react-router-dom";

function Watchlist() {
    return (
        <main className="page-container inner-page empty-state">
            <span className="hero-label">YOUR PERSONAL COLLECTION</span>
            <h1>My Watchlist</h1>
            <p>
                Sign in to save movies and keep track of what you want to watch.
            </p>

            <div className="hero-buttons">
                <Link to="/login" className="primary-button">
                    Login
                </Link>

                <Link to="/movies" className="secondary-button">
                    Discover Movies
                </Link>
            </div>
        </main>
    );
}

export default Watchlist;