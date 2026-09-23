import { useSearchParams, Link } from "react-router-dom";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const results = movies.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <main className="page-container inner-page">
            <div className="page-heading">
                <span className="hero-label">SEARCH MOVIEHUB</span>
                <h1>Search Results</h1>
                <p>
                    Results for: <strong>{query || "All movies"}</strong>
                </p>
            </div>

            {results.length ? (
                <div className="movie-grid">
                    {results.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h2>No matching movies</h2>
                    <p>Try searching with another movie title.</p>
                    <Link to="/movies" className="primary-button">
                        Browse All Movies
                    </Link>
                </div>
            )}
        </main>
    );
}

export default SearchResults;