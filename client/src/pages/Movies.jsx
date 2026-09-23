import { useMemo, useState } from "react";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";

function Movies() {
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("All");
    const [sort, setSort] = useState("title");

    const genres = ["All", ...new Set(movies.map((movie) => movie.genre))];

    const filteredMovies = useMemo(() => {
        return movies
            .filter((movie) =>
                movie.title.toLowerCase().includes(search.toLowerCase())
            )
            .filter((movie) => genre === "All" || movie.genre === genre)
            .sort((a, b) => {
                if (sort === "rating") return b.rating - a.rating;
                if (sort === "year") return b.year - a.year;
                return a.title.localeCompare(b.title);
            });
    }, [search, genre, sort]);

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
                        <MovieCard key={movie.id} movie={movie} />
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