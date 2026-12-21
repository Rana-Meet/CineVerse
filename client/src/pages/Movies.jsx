
import { useMemo, useState, useEffect } from "react";
import { getAllMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

function Movies() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("All");
    const [sort, setSort] = useState("title");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchMovies() {
            try {
                const data = await getAllMovies();
                setMovies(Array.isArray(data) ? data : data.movies || []);
            } catch (err) {
                console.error(err);
                setError("Failed to load movies from server.");
            } finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, []);

    const genres = [
        "All",
        ...new Set(
            movies.flatMap((movie) =>
                Array.isArray(movie.genre)
                    ? movie.genre
                    : movie.genre
                        ? [movie.genre]
                        : []
            )
        )
    ];

    const filteredMovies = useMemo(() => {
        return movies
            .filter((movie) =>
                movie.title?.toLowerCase().includes(search.toLowerCase())
            )
            .filter((movie) =>
                genre === "All" ||
                (Array.isArray(movie.genre)
                    ? movie.genre.includes(genre)
                    : movie.genre === genre)
            )
            .sort((a, b) => {
                if (sort === "rating") {
                    return (b.rating || 0) - (a.rating || 0);
                }

                if (sort === "year") {
                    return (b.year || 0) - (a.year || 0);
                }

                return (a.title || "").localeCompare(b.title || "");
            });
    }, [movies, search, genre, sort]);

    if (loading) {
        return <main className="page-container inner-page">Loading movies...</main>;
    }

    if (error) {
        return <main className="page-container inner-page">{error}</main>;
    }

    return (
        <main className="page-container inner-page">
            <div className="page-heading">
                <span className="hero-label">THE MOVIE COLLECTION</span>
                <h1>Explore Movies</h1>
                <p>Find a film for every mood.</p>
            </div>

            <div className="filter-bar">
                <input
                    type="search"
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                    {genres.map((item) => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="title">Sort by title</option>
                    <option value="rating">Highest rated</option>
                    <option value="year">Newest first</option>
                </select>
            </div>

            <p className="results-count">
                {filteredMovies.length} movies found
            </p>

            {filteredMovies.length > 0 ? (
                <div className="movie-grid">
                    {filteredMovies.map((movie) => (
                        <MovieCard key={movie._id || movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h2>No movies found</h2>
                    <p>Try another title or genre.</p>
                </div>
            )}
        </main>
    );
}

export default Movies;
