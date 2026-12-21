import { Link } from "react-router-dom";

function AdminMovieTable({
    movies,
    onDelete,
    onToggleTrending
}) {
    if (!movies.length) {
        return (
            <div className="admin-empty">
                <h3>No movies found</h3>
                <p>Add your first movie to the database.</p>

                <Link
                    to="/admin/movies/add"
                    className="admin-primary-button"
                >
                    Add Movie
                </Link>
            </div>
        );
    }

    return (
        <div className="admin-table-wrapper">

            <table className="admin-table">

                <thead>
                    <tr>
                        <th>Movie</th>
                        <th>Year</th>
                        <th>Rating</th>
                        <th>Genre</th>
                        <th>Trending</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {movies.map((movie) => (

                        <tr key={movie._id}>

                            <td>

                                <div className="admin-movie-cell">

                                    {movie.poster ? (
                                        <img
                                            src={movie.poster}
                                            alt={movie.title}
                                            className="admin-movie-poster"
                                        />
                                    ) : (
                                        <div className="admin-no-poster">
                                            🎬
                                        </div>
                                    )}

                                    <div>

                                        <strong>
                                            {movie.title}
                                        </strong>

                                        <span>
                                            ID: {movie._id}
                                        </span>

                                    </div>

                                </div>

                            </td>


                            <td>
                                {movie.year || "-"}
                            </td>


                            <td>
                                <span className="admin-rating">
                                    ⭐ {Number(movie.rating || 0).toFixed(1)}
                                </span>
                            </td>


                            <td>
                                {Array.isArray(movie.genre)
                                    ? movie.genre.join(", ")
                                    : movie.genre || "-"}
                            </td>


                            <td>

                                <button
                                    type="button"
                                    className={
                                        movie.trending
                                            ? "trending-button active"
                                            : "trending-button"
                                    }
                                    onClick={() =>
                                        onToggleTrending(movie._id)
                                    }
                                >
                                    {movie.trending
                                        ? "🔥 ON"
                                        : "OFF"}
                                </button>

                            </td>


                            <td>

                                <div className="admin-actions">

                                    <Link
                                        to={`/admin/movies/edit/${movie._id}`}
                                        className="admin-edit-button"
                                    >
                                        Edit
                                    </Link>


                                    <button
                                        type="button"
                                        className="admin-delete-button"
                                        onClick={() =>
                                            onDelete(movie._id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default AdminMovieTable;