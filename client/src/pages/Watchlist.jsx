import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, isLoggedIn } from "../services/authService";

function Watchlist() {
    const navigate = useNavigate();

    const [movies, setMovies] = useState([]);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check login
        if (!isLoggedIn()) {
            setUser(null);
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser) {
            setUser(null);
            return;
        }

        setUser(currentUser);

        // Create a unique watchlist for each user
        const userId =
            currentUser._id ||
            currentUser.id ||
            currentUser.email;

        const watchlistKey = `moviehub_watchlist_${userId}`;

        const savedMovies =
            JSON.parse(localStorage.getItem(watchlistKey)) || [];

        setMovies(savedMovies);
    }, []);

    // Remove movie from watchlist
    function removeFromWatchlist(movieId) {
        if (!user) return;

        const userId =
            user._id ||
            user.id ||
            user.email;

        const watchlistKey = `moviehub_watchlist_${userId}`;

        const updatedMovies = movies.filter(
            (movie) => movie._id !== movieId
        );

        setMovies(updatedMovies);

        localStorage.setItem(
            watchlistKey,
            JSON.stringify(updatedMovies)
        );
    }

    // User is not logged in
    if (!isLoggedIn() || !user) {
        return (
            <main className="page-container inner-page empty-state">
                <span className="hero-label">
                    YOUR PERSONAL COLLECTION
                </span>

                <h1>My Watchlist</h1>

                <p>
                    Sign in to save movies and keep track of what
                    you want to watch.
                </p>

                <div className="hero-buttons">
                    <Link
                        to="/login"
                        className="primary-button"
                    >
                        Login
                    </Link>

                    <Link
                        to="/movies"
                        className="secondary-button"
                    >
                        Discover Movies
                    </Link>
                </div>
            </main>
        );
    }

    // User is logged in but watchlist is empty
    if (movies.length === 0) {
        return (
            <main className="page-container inner-page empty-state">
                <span className="hero-label">
                    YOUR PERSONAL COLLECTION
                </span>

                <h1>My Watchlist</h1>

                <p>
                    Your watchlist is empty.
                    <br />
                    Add movies that you want to watch later.
                </p>

                <div className="hero-buttons">
                    <Link
                        to="/movies"
                        className="primary-button"
                    >
                        Discover Movies
                    </Link>
                </div>
            </main>
        );
    }

    // Show watchlist
    return (
        <main className="page-container inner-page">

            <div className="watchlist-header">

                <div>
                    <span className="hero-label">
                        YOUR PERSONAL COLLECTION
                    </span>

                    <h1>My Watchlist</h1>

                    <p>
                        Welcome,{" "}
                        <strong>
                            {user.name ||
                                user.fullName ||
                                user.username ||
                                "User"}
                        </strong>
                        .
                    </p>
                </div>

                <span className="watchlist-count">
                    {movies.length}{" "}
                    {movies.length === 1
                        ? "Movie"
                        : "Movies"}
                </span>

            </div>


            <div className="movie-grid">

                {movies.map((movie) => {

                    const movieId = movie._id;

                    const year =
                        movie.year ||
                        movie.releaseDate?.slice(0, 4) ||
                        "N/A";

                    return (
                        <article
                            className="movie-card"
                            key={movieId}
                        >

                            <Link
                                to={`/movie/${movieId}`}
                                className="poster-link"
                            >
                                <img
                                    src={
                                        movie.poster ||
                                        "https://placehold.co/400x600/20212a/f5c518?text=No+Poster"
                                    }
                                    alt={`${movie.title} poster`}
                                    className="movie-poster"
                                    loading="lazy"
                                />
                            </Link>


                            <div className="movie-info">

                                <div className="movie-title-row">

                                    <Link
                                        to={`/movie/${movieId}`}
                                        className="movie-title"
                                    >
                                        {movie.title}
                                    </Link>

                                    <span className="rating">
                                        ★{" "}
                                        {Number(
                                            movie.rating || 0
                                        ).toFixed(1)}
                                    </span>

                                </div>


                                <p className="movie-meta">
                                    {year}
                                </p>


                                <div className="movie-card-actions">

                                    <Link
                                        to={`/movie/${movieId}`}
                                        className="details-link"
                                    >
                                        View Details →
                                    </Link>


                                    <button
                                        type="button"
                                        className="remove-watchlist-button"
                                        onClick={() =>
                                            removeFromWatchlist(
                                                movieId
                                            )
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        </article>
                    );
                })}

            </div>

        </main>
    );
}

export default Watchlist;