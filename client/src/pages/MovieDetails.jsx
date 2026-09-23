
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../services/movieService";

function MovieDetails() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadDetails() {
            try {
                setLoading(true);
                setError("");

                if (!id || id === "undefined" || id === "null") {
                    throw new Error("Invalid movie ID.");
                }

                const data = await getMovieDetails(id);
                const movieData = data.movie || data;

                if (!movieData || !movieData._id) {
                    throw new Error("Movie not found.");
                }

                if (!cancelled) {
                    setMovie(movieData);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.message ||
                        err.message ||
                        "Unable to load movie details."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadDetails();

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (loading) {
        return (
            <main className="page-container inner-page">
                <p className="state-message">
                    Loading movie details...
                </p>
            </main>
        );
    }

    if (error || !movie) {
        return (
            <main className="page-container inner-page empty-state">
                <h1>Unable to load movie</h1>
                <p>{error || "Movie not found."}</p>

                <Link to="/movies" className="primary-button">
                    Browse Movies
                </Link>
            </main>
        );
    }

    const poster =
        movie.poster ||
        "https://placehold.co/400x600/20212a/f5c518?text=No+Poster";

    const cast = Array.isArray(movie.cast) ? movie.cast : [];
    const genres = Array.isArray(movie.genres) ? movie.genres : [];

    return (
        <main className="page-container inner-page">

            <div className="details-layout">

                <img
                    src={poster}
                    alt={`${movie.title} poster`}
                    className="details-poster"
                />

                <div className="details-content">

                    <span className="hero-label">
                        MOVIE DETAILS
                    </span>

                    <h1>{movie.title}</h1>

                    <div className="details-meta">
                        <span>{movie.year || "Year unknown"}</span>

                        {movie.runtime > 0 && (
                            <span>{movie.runtime} min</span>
                        )}

                        {genres.map((genre, index) => (
                            <span key={index}>
                                {typeof genre === "string"
                                    ? genre
                                    : genre.name}
                            </span>
                        ))}
                    </div>

                    <div className="large-rating">
                        <span>★</span>{" "}
                        {Number(movie.rating || 0).toFixed(1)}
                        <small> / 10</small>
                    </div>

                    <h3>Overview</h3>

                    <p className="overview">
                        {movie.overview || "No overview is available."}
                    </p>

                    {movie.director && (
                        <p className="director">
                            <strong>Director:</strong>{" "}
                            {typeof movie.director === "string"
                                ? movie.director
                                : movie.director.name}
                        </p>
                    )}

                    <div className="hero-buttons">

                        <button
                            className="primary-button"
                            onClick={() =>
                                alert(
                                    "Watchlist functionality will be added soon."
                                )
                            }
                        >
                            + Add to Watchlist
                        </button>

                        <Link
                            to="/login"
                            className="secondary-button"
                        >
                            Rate This Movie
                        </Link>

                    </div>

                    {movie.trailer && (
                        <a
                            className="details-link trailer-link"
                            href={
                                typeof movie.trailer === "string"
                                    ? movie.trailer
                                    : movie.trailer.url ||
                                      (movie.trailer.key
                                          ? `https://www.youtube.com/watch?v=${movie.trailer.key}`
                                          : "#")
                            }
                            target="_blank"
                            rel="noreferrer"
                        >
                            ▶ Watch Trailer
                        </a>
                    )}

                </div>
            </div>

            <section className="cast-section">

                <h2>Top Cast</h2>

                {cast.length > 0 ? (
                    <div className="cast-grid">

                        {cast.map((person, index) => {
                            const name =
                                typeof person === "string"
                                    ? person
                                    : person.name || "Unknown";

                            const character =
                                typeof person === "string"
                                    ? ""
                                    : person.character || "";

                            const profile =
                                typeof person === "string"
                                    ? ""
                                    : person.profile || "";

                            return (
                                <article
                                    className="cast-card"
                                    key={person._id || person.id || index}
                                >
                                    {profile && (
                                        <img
                                            src={profile}
                                            alt={name}
                                        />
                                    )}

                                    <div>
                                        <strong>{name}</strong>
                                        {character && <p>{character}</p>}
                                    </div>
                                </article>
                            );
                        })}

                    </div>
                ) : (
                    <p className="state-message">
                        Cast information unavailable.
                    </p>
                )}

            </section>

            <section className="review-placeholder">

                <h2>Ratings &amp; Reviews</h2>

                <p>
                    Sign in to rate this movie and share your review.
                </p>

                <Link to="/login" className="primary-button">
                    Sign In to Review
                </Link>

            </section>

        </main>
    );
}

export default MovieDetails;