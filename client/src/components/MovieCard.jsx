
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    const year = movie.year || movie.releaseDate?.slice(0, 4) || "N/A";

    return (
        <article className="movie-card">
            <Link to={`/movie/${movie._id}`} className="poster-link">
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
                        to={`/movie/${movie._id}`}
                        className="movie-title"
                    >
                        {movie.title}
                    </Link>

                    <span className="rating">
                        ★ {Number(movie.rating || 0).toFixed(1)}
                    </span>
                </div>

                <p className="movie-meta">{year}</p>

                <Link
                    to={`/movie/${movie._id}`}
                    className="details-link"
                >
                    View Details →
                </Link>
            </div>
        </article>
    );
}

export default MovieCard;