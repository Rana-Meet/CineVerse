
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieSection from "../components/MovieSection";
import FeaturedMovieSlider from "../components/FeaturedMovieSlider";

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

                const [
                    trendingData,
                    popularData,
                    topRatedData
                ] = await Promise.all([
                    getTrendingMovies(),
                    getPopularMovies(),
                    getTopRatedMovies()
                ]);

                setTrending(trendingData.results || []);
                setPopular(popularData.results || []);
                setTopRated(topRatedData.results || []);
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
        <div className="home-page">

            {/* Hero */}
            <section className="hero">
                <div className="hero-content">

                    <span className="hero-label">
                        YOUR CINEMA UNIVERSE
                    </span>

                    <h1>
                        Discover Stories.
                        <br />
                        <span>Live Every Moment.</span>
                    </h1>

                    <p>
                        Explore extraordinary movies, discover your next
                        obsession, and build a collection of stories
                        worth remembering.
                    </p>

                    <div className="hero-buttons">
                        <Link
                            to="/movies"
                            className="primary-button"
                        >
                            <span>Explore Movies</span>
                            <span>↗</span>
                        </Link>

                        <Link
                            to="/register"
                            className="secondary-button"
                        >
                            Join the Community
                        </Link>
                    </div>

                    <div className="hero-trust">
                        <span className="hero-trust-dot"></span>
                        <span>
                            DISCOVER · WATCHLIST · REVIEW
                        </span>
                    </div>
                </div>

                {/* Decoration */}
                <div className="hero-decoration">

                    <div className="hero-orbit hero-orbit-one"></div>
                    <div className="hero-orbit hero-orbit-two"></div>

                    <div className="hero-circle">
                        <div className="hero-circle-inner">
                            <span className="hero-circle-small">
                                CINE
                            </span>

                            <span className="hero-circle-logo">
                                CV
                            </span>

                            <span className="hero-circle-bottom">
                                VERSE
                            </span>
                        </div>
                    </div>

                    <span className="hero-decoration-caption">
                        YOUR CINEMA UNIVERSE
                    </span>
                </div>

                <div className="hero-bottom-glow"></div>
            </section>

            {/* Main Content */}
            <main className="page-container">

                {/* Featured */}
                <FeaturedMovieSlider
                    movies={popular}
                    loading={loading}
                />

                {/* Error */}
                {error && (
                    <div className="error-box">
                        <span>{error}</span>

                        <button
                            type="button"
                            onClick={() =>
                                window.location.reload()
                            }
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Movie Sections */}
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

                {/* Join Banner */}
                <section className="join-banner">
                    <div>
                        <span className="join-banner-label">
                            YOUR NEXT FAVORITE IS WAITING
                        </span>

                        <h2>
                            Make Every Movie
                            <span> Count.</span>
                        </h2>

                        <p>
                            Create your watchlist, rate films, and share
                            your reviews with the community.
                        </p>
                    </div>

                    <Link
                        to="/register"
                        className="primary-button"
                    >
                        Create Free Account ↗
                    </Link>
                </section>

            </main>
        </div>
    );
}

export default Home;
