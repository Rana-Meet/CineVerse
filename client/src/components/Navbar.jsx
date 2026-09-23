import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    function handleSearch(e) {
        e.preventDefault();

        if (search.trim()) {
            navigate(`/search?q=${encodeURIComponent(search.trim())}`);
            setSearch("");
        }
    }

    return (
        <header className="navbar">
            <Link to="/" className="logo">
                {/* CineVerse */}
                Cine<span>Verse</span>
            </Link>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/movies">Movies</Link>
                <Link to="/watchlist">Watchlist</Link>
            </nav>

            <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="search"
                    placeholder="Search movies..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div className="auth-links">
                <Link to="/login" className="login-link">Login</Link>
                <Link to="/register" className="register-link">Sign Up</Link>
            </div>
        </header>
    );
}

export default Navbar;