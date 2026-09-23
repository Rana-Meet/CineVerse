import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieSection from "../components/MovieSection";
import {
    getTrendingMovies,
    getPopularMovies,
    getTopRatedMovies
} from "../services/movieService";

function Home() {
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadMovies() {
            try {
                setLoading(true);
                setError("");

                const [trendingData, popularData, topRatedData] =
                    await Promise.all([
                        getTrendingMovies(),
                        getPopularMovies(),
                        getTopRatedMovies()
                    ]);

                setTrending(trendingData.results);
                setPopular(popularData.results);
                setTopRated(topRatedData.results);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load movies. Please try again."
                );
            } finally {
                setLoading(false);
            }
        }

        loadMovies();
    }, []);

    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-label">WELCOME TO MOVIEHUB</span>

                    <h1>
                        Find Your Next
                        <br />
                        <span>Favorite Movie</span>
                    </h1>

                    <p>
                        Explore movies, discover unforgettable stories,
                        and share your opinions with movie lovers.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/movies" className="primary-button">
                            Explore Movies
                        </Link>

                        <Link to="/register" className="secondary-button">
                            Join MovieHub
                        </Link>
                    </div>
                </div>

                <div className="hero-decoration">
                    <div className="hero-circle">CV</div>
                    <span>YOUR CINEMA UNIVERSE</span>
                </div>
            </section>

            <main className="page-container">
                {error && (
                    <div className="error-box">
                        {error}
                        <button onClick={() => window.location.reload()}>
                            Retry
                        </button>
                    </div>
                )}

                <MovieSection
                    title="🔥 Trending This Week"
                    movies={trending}
                    loading={loading}
                    error={error}
                />

                <MovieSection
                    title="🎬 Popular Movies"
                    movies={popular}
                    loading={loading}
                    error={error}
                />

                <MovieSection
                    title="⭐ Top Rated Movies"
                    movies={topRated}
                    loading={loading}
                    error={error}
                />

                <section className="join-banner">
                    <div>
                        <h2>Make Every Movie Count</h2>
                        <p>
                            Create your watchlist, rate films, and share
                            your reviews with the community.
                        </p>
                    </div>

                    <Link to="/register" className="primary-button">
                        Create Free Account
                    </Link>
                </section>
            </main>
        </>
    );
}

export default Home;