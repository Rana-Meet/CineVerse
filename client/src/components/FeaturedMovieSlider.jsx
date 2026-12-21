
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import "./FeaturedMovieSlider.css";
function FeaturedMovieSlider({ movies = [], loading = false }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Keep only valid movies
    const validMovies = movies.filter(
        (movie) => movie && movie._id && movie.title
    );

    // Reset slider when movies change
    useEffect(() => {
        setActiveIndex(0);
    }, [validMovies.length]);

    // Automatic slider
    useEffect(() => {
        if (validMovies.length <= 1 || isPaused) return;

        const timer = setInterval(() => {
            setActiveIndex((current) =>
                (current + 1) % validMovies.length
            );
        }, 5000);

        return () => clearInterval(timer);
    }, [validMovies.length, isPaused]);

    // Previous slide
    const previousSlide = () => {
        setActiveIndex((current) =>
            (current - 1 + validMovies.length) %
            validMovies.length
        );
    };

    // Next slide
    const nextSlide = () => {
        setActiveIndex((current) =>
            (current + 1) % validMovies.length
        );
    };

    if (loading) {
        return (
            <div className="featured-loading">
                <div className="featured-spinner"></div>
                <p>Discovering cinematic worlds...</p>
            </div>
        );
    }

    if (!validMovies.length) {
        return (
            <section className="featured-section">
                <div className="featured-heading">
                    <div className="featured-heading-info">
                        <span className="featured-label">
                            YOUR CINEMA UNIVERSE
                        </span>
                        <h2>Featured Movies</h2>
                    </div>
                </div>

                <div className="featured-empty">
                    <h3>No featured movies available</h3>
                    <p>
                        Add movies from the admin panel
                        and try again.
                    </p>
                </div>
            </section>
        );
    }

    // Protect against index out of range
    const safeIndex = activeIndex % validMovies.length;
    const movie = validMovies[safeIndex];

    const poster =
        movie.poster ||
        movie.posterUrl ||
        movie.image ||
        movie.backdrop ||
        "";

    const backdrop =
        movie.backdrop ||
        movie.backdropUrl ||
        movie.poster ||
        movie.posterUrl ||
        "";

    return (
        <section
            className="featured-section"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Heading */}
            <div className="featured-heading">
                <div className="featured-heading-info">
                    <span className="featured-label">
                        YOUR CINEMA UNIVERSE
                    </span>

                    <h2>
                        Featured <span>Movies</span>
                    </h2>

                    <p>Stories worth watching.</p>
                </div>

                {validMovies.length > 1 && (
                    <div className="featured-controls">
                        <button
                            type="button"
                            onClick={previousSlide}
                            aria-label="Previous movie"
                        >
                            &#8592;
                        </button>

                        <button
                            type="button"
                            onClick={nextSlide}
                            aria-label="Next movie"
                        >
                            &#8594;
                        </button>
                    </div>
                )}
            </div>

            {/* Active Movie */}
            <div className="featured-slider">
                <article
                    className="featured-slide"
                    key={movie._id}
                >
                    <div
                        className="featured-background"
                        style={{
                            backgroundImage: backdrop
                                ? `linear-gradient(
                                    90deg,
                                    rgba(18,15,18,.98) 0%,
                                    rgba(18,15,18,.85) 50%,
                                    rgba(18,15,18,.40) 100%
                                ), url("${backdrop}")`
                                : `linear-gradient(
                                    120deg,
                                    #171321,
                                    #111827,
                                    #24152d
                                )`
                        }}
                    >
                        {/* Movie Details */}
                        <div className="featured-content">
                            <span className="featured-tag">
                                <span className="featured-tag-dot"></span>
                                FEATURED FILM
                            </span>

                            <h1>{movie.title}</h1>

                            <div className="featured-meta">
                                <span>
                                    {movie.year ||
                                        movie.releaseYear ||
                                        "N/A"}
                                </span>

                                <span className="featured-rating">
                                    ★{" "}
                                    {Number(
                                        movie.rating || 0
                                    ).toFixed(1)}
                                </span>

                                <span>
                                    {movie.runtime ||
                                        movie.duration ||
                                        "Movie"}
                                </span>
                            </div>

                            <p>
                                {movie.overview ||
                                    movie.description ||
                                    "Discover this movie and explore its story."}
                            </p>

                            <div className="featured-buttons">
                                <Link
                                    to={`/movie/${movie._id}`}
                                    className="featured-watch-button"
                                >
                                    ▶ View Movie
                                </Link>

                                {movie.trailer && (
                                    <a
                                        href={movie.trailer}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="featured-trailer-button"
                                    >
                                        Watch Trailer ↗
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Poster */}
                        <Link
                            to={`/movie/${movie._id}`}
                            className="featured-poster-link"
                        >
                            <img
                                src={
                                    poster ||
                                    "https://placehold.co/300x450/171321/ffffff?text=No+Poster"
                                }
                                alt={`${movie.title} poster`}
                                onError={(event) => {
                                    event.currentTarget.onerror = null;
                                    event.currentTarget.src =
                                        "https://placehold.co/300x450/171321/ffffff?text=No+Poster";
                                }}
                            />
                        </Link>

                        {/* Slide Number */}
                        <div className="featured-number">
                            {String(safeIndex + 1).padStart(2, "0")}
                            <span>
                                /{" "}
                                {String(
                                    validMovies.length
                                ).padStart(2, "0")}
                            </span>
                        </div>
                    </div>
                </article>
            </div>

            {/* Slider Footer */}
            <div className="featured-slider-footer">
                <div className="featured-dots">
                    {validMovies.map((item, index) => (
                        <button
                            key={item._id}
                            type="button"
                            className={
                                safeIndex === index
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveIndex(index)
                            }
                            aria-label={`Go to movie ${index + 1}`}
                        />
                    ))}
                </div>

                <span className="featured-slider-hint">
                    DISCOVER YOUR NEXT MOVIE
                </span>
            </div>
        </section>
    );
}

export default FeaturedMovieSlider;
