
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    if (!movie) {
        return null;
    }

    // MongoDB ID
    const movieId =
        movie._id ||
        movie.id ||
        movie.movieId;

    const year =
        movie.year ||
        movie.releaseDate?.slice(0, 4) ||
        "N/A";

    const rating =
        Number(movie.rating ?? 0).toFixed(1);

    // Prevent /movie/undefined
    if (!movieId) {
        return (
            <article className="movie-card">
                <img
                    src={
                        movie.poster ||
                        "https://placehold.co/400x600/20212a/f5c518?text=No+Poster"
                    }
                    alt={`${movie.title || "Movie"} poster`}
                    className="movie-poster"
                    loading="lazy"
                />

                <div className="movie-info">
                    <div className="movie-title-row">
                        <span className="movie-title">
                            {movie.title || "Untitled Movie"}
                        </span>

                        <span className="rating">
                            ★ {rating}
                        </span>
                    </div>

                    <p className="movie-meta">
                        {year}
                    </p>

                    <span className="details-link">
                        Movie ID Missing
                    </span>
                </div>
            </article>
        );
    }

    return (
        <article className="movie-card">

            <Link
                to={`/movie/${movieId}`}
                className="poster-link"
            >
                <img
                    src={
                        movie.poster ||
                        "https://placehold.co/400x600/20212a/f5c518?text=No+Poster"
                    }
                    alt={`${movie.title || "Movie"} poster`}
                    className="movie-poster"
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.src =
                            "https://placehold.co/400x600/20212a/f5c518?text=No+Poster";
                    }}
                />
            </Link>

            <div className="movie-info">

                <div className="movie-title-row">

                    <Link
                        to={`/movie/${movieId}`}
                        className="movie-title"
                    >
                        {movie.title || "Untitled Movie"}
                    </Link>

                    <span className="rating">
                        ★ {rating}
                    </span>

                </div>

                <p className="movie-meta">
                    {year}
                </p>

                <Link
                    to={`/movie/${movieId}`}
                    className="details-link"
                >
                    View Details →
                </Link>

            </div>

        </article>
    );
}

export default MovieCard;
