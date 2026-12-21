import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminMovieTable from "../../components/admin/AdminMovieTable";

import {
    getAdminMovies,
    deleteAdminMovie,
    toggleAdminTrending
} from "../../services/adminService";

function AdminMovies() {

    const [movies, setMovies] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    async function loadMovies() {

        try {

            setLoading(true);
            setError("");

            const data =
                await getAdminMovies(search);

            setMovies(data.movies || []);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to load movies."
            );

        } finally {

            setLoading(false);

        }
    }


    useEffect(() => {
        loadMovies();
    }, []);


    async function handleSearch(event) {

        event.preventDefault();

        loadMovies();

    }


    async function handleDelete(id) {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this movie?"
            );

        if (!confirmed) {
            return;
        }


        try {

            await deleteAdminMovie(id);

            setMovies(
                (currentMovies) =>
                    currentMovies.filter(
                        (movie) =>
                            movie._id !== id
                    )
            );

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Unable to delete movie."
            );

        }
    }


    async function handleTrending(id) {

        try {

            const data =
                await toggleAdminTrending(id);

            setMovies(
                (currentMovies) =>
                    currentMovies.map(
                        (movie) =>
                            movie._id === id
                                ? data.movie
                                : movie
                    )
            );

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Unable to update trending status."
            );

        }
    }


    return (
        <div className="admin-layout">

            <AdminSidebar />


            <main className="admin-main">

                <AdminHeader
                    title="Movies"
                    description="Add, edit and manage all movies."
                />


                <div className="admin-content-toolbar">

                    <form
                        className="admin-search"
                        onSubmit={handleSearch}
                    >

                        <input
                            type="text"
                            placeholder="Search movie..."
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                        />

                        <button type="submit">
                            Search
                        </button>

                    </form>


                    <Link
                        to="/admin/movies/add"
                        className="admin-primary-button"
                    >
                        + Add Movie
                    </Link>

                </div>


                {error && (
                    <div className="admin-error">
                        {error}
                    </div>
                )}


                {loading ? (
                    <div className="admin-loading">
                        Loading movies...
                    </div>
                ) : (
                    <AdminMovieTable
                        movies={movies}
                        onDelete={handleDelete}
                        onToggleTrending={handleTrending}
                    />
                )}

            </main>

        </div>
    );
}

export default AdminMovies;