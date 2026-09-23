
import MovieCard from "./MovieCard";

function MovieSection({
    title,
    movies = [],
    loading = false,
    error = ""
}) {
    return (
        <section className="movie-section">
            <div className="section-heading">
                <h2>{title}</h2>
            </div>

            {loading && (
                <p className="state-message">Loading movies...</p>
            )}

            {!loading && error && (
                <p className="error-message">{error}</p>
            )}

            {!loading && !error && movies.length === 0 && (
                <p className="state-message">No movies available.</p>
            )}

            {!loading && !error && movies.length > 0 && (
                <div className="movie-grid">
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie._id}
                            movie={movie}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default MovieSection;