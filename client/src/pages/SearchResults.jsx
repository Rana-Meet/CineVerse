
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await searchMovies(query, 1);

                setMovies(
                    response.movies ||
                    response.results ||
                    response.data?.movies ||
                    response.data?.results ||
                    []
                );
            } catch (err) {
                console.error("Search error:", err);
                setError("Failed to load search results.");
                setMovies([]);
            } finally {
                setLoading(false);
            }
        };

        if (query.trim()) {
            fetchMovies();
        } else {
            setMovies([]);
            setLoading(false);
        }
    }, [query]);

    if (loading) {
        return <h2>Searching movies...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="movies-page">
            <h2>Search Results for "{query}"</h2>

            {movies.length === 0 ? (
                <p>No movies found.</p>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie._id || movie.id}
                            movie={movie}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default SearchResults;
