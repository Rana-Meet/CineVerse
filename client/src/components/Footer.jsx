import { Link } from "react-router-dom";

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer sentry-style-footer">
            <div className="footer-lights" aria-hidden="true">
                {Array.from({ length: 34 }, (_, i) => (
                    <span className={`footer-light light-${i % 7}`} key={i} />
                ))}
            </div>

            <div className="footer-main">
                <div className="footer-column">
                    <h3>COMPANY</h3>
                    <Link to="/">About CineVerse</Link>
                    <Link to="/movies">Browse Movies</Link>
                    <Link to="/contact">Contact Us</Link>
                    <Link to="/movies">Discover Cinema</Link>
                    <Link to="/register">Join CineVerse</Link>
                </div>

                <div className="footer-column">
                    <h3>PLATFORM</h3>
                    <Link to="/movies">Movie Database</Link>
                    <Link to="/movies">Movie Ratings</Link>
                    <Link to="/watchlist">Watchlist</Link>
                    <Link to="/movies">Search & Discover</Link>
                    <Link to="/movies">Trending Movies</Link>
                    <Link to="/movies">Top Rated</Link>
                </div>

                <div className="footer-column">
                    <h3>SOLUTIONS</h3>
                    <Link to="/movies">Browse Movies</Link>
                    <Link to="/watchlist">Build Your Watchlist</Link>
                    <Link to="/register">Create an Account</Link>
                    <Link to="/login">Personal Movie Picks</Link>
                    <Link to="/movies">Explore Genres</Link>
                </div>

                <div className="footer-column">
                    <h3>GET HELP</h3>
                    <Link to="/contact">Contact Support</Link>
                    <Link to="/contact">Help Center</Link>
                    <Link to="/contact">Send Feedback</Link>
                    <Link to="/contact">FAQs</Link>
                    <span className="footer-status"><i /> All systems operational</span>
                </div>
            </div>

            <div className="footer-bottom sentry-footer-bottom">
                <div className="footer-legal">
                    <Link to="/contact">TERMS</Link>
                    <Link to="/contact">PRIVACY POLICY</Link>
                    <Link to="/contact">COMMUNITY</Link>
                </div>
                <div className="footer-socials footer-social-icons">
                    <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
                    <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
                    <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">⌘</a>
                </div>
                <p>© {year} CineVerse. All rights reserved.</p>
                <span className="footer-made">MADE FOR MOVIE LOVERS <b>♥</b></span>
            </div>
        </footer>
    );
}

export default Footer;
