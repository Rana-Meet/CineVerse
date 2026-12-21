
import { Link } from "react-router-dom";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">

            <div className="footer-main">

                {/* Brand Section */}
                <div className="footer-brand-section">

                    <Link to="/" className="footer-logo">
                        Cine<span>Verse</span>
                    </Link>

                    <p className="footer-description">
                        Your ultimate destination for movies.
                        Discover films, explore ratings, and
                        share your love for cinema.
                    </p>

                    <div className="footer-socials">
                        <a
                            href="https://www.instagram.com/rana_meet7?xtok=MWdkdzkwZG5sM2dwYw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            Instagram
                        </a>

                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >
                            Facebook
                        </a>

                        <a
                            href="https://www.youtube.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube"
                        >
                            YouTube
                        </a>
                    </div>

                </div>


                {/* Explore Links */}
                <div className="footer-column">

                    <h3>Explore</h3>

                    <Link to="/">Home</Link>
                    <Link to="/movies">Browse Movies</Link>
                    <Link to="/movies">Popular Movies</Link>
                    <Link to="/movies">Top Rated Movies</Link>

                </div>


                {/* Account Links */}
                <div className="footer-column">

                    <h3>My Account</h3>

                    <Link to="/login">Login</Link>
                    <Link to="/register">Create Account</Link>
                    <Link to="/watchlist">My Watchlist</Link>

                </div>


                {/* About Section */}
                <div className="footer-column footer-about">

                    <h3>About CineVerse</h3>

                    <p>
                        A place for movie lovers to discover
                        great stories, rate their favourite films,
                        and build their personal watchlists.
                    </p>

                    <Link to="/movies" className="footer-explore-link">
                        Start Exploring →
                    </Link>

                </div>

            </div>


            {/* Footer Bottom */}
            <div className="footer-bottom">

                <p>
                    © {currentYear} CineVerse.
                    All rights reserved.
                </p>

                <p className="footer-tagline">
                    Made for movie lovers <span>♥</span>
                </p>

            </div>

        </footer>
    );
}

export default Footer;
