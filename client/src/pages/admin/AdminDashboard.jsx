import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getAdminDashboard,
    adminLogout
} from "../../services/adminService";


function AdminDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalMovies: 0,
        trendingMovies: 0,
        averageRating: "0.0"
    });

    const [movies, setMovies] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =====================================================
    // LOAD DASHBOARD
    // =====================================================

    useEffect(() => {

        async function loadDashboard() {

            try {

                setLoading(true);
                setError("");

                const data = await getAdminDashboard();

                console.log(
                    "ADMIN DASHBOARD RESPONSE:",
                    data
                );


                // Set statistics safely

                setStats(
                    data?.stats || {
                        totalMovies: 0,
                        trendingMovies: 0,
                        averageRating: "0.0"
                    }
                );


                // Make sure movies is always an array

                setMovies(
                    Array.isArray(data?.movies)
                        ? data.movies
                        : []
                );


            } catch (err) {

                console.error(
                    "Admin dashboard error:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Unable to load admin dashboard."
                );

                setMovies([]);

            } finally {

                setLoading(false);

            }

        }


        loadDashboard();

    }, []);


    // =====================================================
    // LOGOUT
    // =====================================================

    function handleLogout() {

        adminLogout();

        navigate("/admin/login");

    }


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <main className="admin-page">

                <div className="admin-loading">

                    Loading Admin Dashboard...

                </div>

            </main>

        );

    }


    // =====================================================
    // DASHBOARD
    // =====================================================

    return (

        <main className="admin-page">


            {/* =========================================
                SIDEBAR
            ========================================= */}

            <aside className="admin-sidebar">

                <div className="admin-logo">

                    Cine<span>Verse</span>

                </div>


                <div className="admin-label">

                    ADMIN PANEL

                </div>


                <nav className="admin-nav">

                    <Link
                        to="/admin"
                        className="active"
                    >
                        Dashboard
                    </Link>


                    <Link to="/admin/movies">

                        Movies

                    </Link>


                    <Link to="/admin/movies/add">

                        Add Movie

                    </Link>

                </nav>


                <button
                    type="button"
                    className="admin-logout"
                    onClick={handleLogout}
                >

                    Logout

                </button>

            </aside>


            {/* =========================================
                MAIN CONTENT
            ========================================= */}

            <section className="admin-content">


                {/* HEADER */}

                <div className="admin-header">

                    <div>

                        <span className="admin-kicker">

                            ADMIN DASHBOARD

                        </span>


                        <h1>

                            Welcome Back, Admin

                        </h1>


                        <p>

                            Manage your CineVerse movie platform.

                        </p>

                    </div>


                    <Link
                        to="/admin/movies/add"
                        className="admin-primary-button"
                    >

                        + Add Movie

                    </Link>

                </div>


                {/* ERROR */}

                {error && (

                    <div className="admin-error">

                        {error}

                    </div>

                )}


                {/* =========================================
                    STATISTICS
                ========================================= */}

                <div className="admin-stats">


                    {/* TOTAL MOVIES */}

                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">

                            🎬

                        </div>


                        <div>

                            <span>

                                Total Movies

                            </span>


                            <strong>

                                {stats.totalMovies}

                            </strong>

                        </div>

                    </div>


                    {/* TRENDING */}

                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">

                            🔥

                        </div>


                        <div>

                            <span>

                                Trending Movies

                            </span>


                            <strong>

                                {stats.trendingMovies}

                            </strong>

                        </div>

                    </div>


                    {/* RATING */}

                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">

                            ⭐

                        </div>


                        <div>

                            <span>

                                Average Rating

                            </span>


                            <strong>

                                {stats.averageRating}

                            </strong>

                        </div>

                    </div>


                </div>


                {/* =========================================
                    RECENT MOVIES
                ========================================= */}

                <section className="admin-section">


                    <div className="admin-section-header">

                        <div>

                            <span className="admin-kicker">

                                MOVIE MANAGEMENT

                            </span>


                            <h2>

                                Recent Movies

                            </h2>

                        </div>


                        <Link
                            to="/admin/movies"
                            className="admin-view-all"
                        >

                            View All

                        </Link>

                    </div>


                    {/* NO MOVIES */}

                    {movies.length === 0 ? (

                        <div className="admin-empty">

                            <div className="admin-empty-icon">

                                🎬

                            </div>


                            <h3>

                                No Movies Found

                            </h3>


                            <p>

                                Add your first movie from
                                the admin panel.

                            </p>


                            <Link
                                to="/admin/movies/add"
                                className="admin-primary-button"
                            >

                                Add First Movie

                            </Link>

                        </div>

                    ) : (


                        /* MOVIE TABLE */

                        <div className="admin-movie-table">


                            <div className="admin-table-header">

                                <span>

                                    Movie

                                </span>


                                <span>

                                    Year

                                </span>


                                <span>

                                    Rating

                                </span>


                                <span>

                                    Status

                                </span>


                                <span>

                                    Action

                                </span>

                            </div>


                            {movies.map((movie) => (

                                <div
                                    className="admin-table-row"
                                    key={movie._id}
                                >


                                    {/* MOVIE */}

                                    <div className="admin-movie-info">


                                        {movie.poster ? (

                                            <img
                                                src={movie.poster}
                                                alt={
                                                    movie.title ||
                                                    "Movie"
                                                }
                                                className="admin-movie-poster"
                                            />

                                        ) : (

                                            <div className="admin-no-poster">

                                                🎬

                                            </div>

                                        )}


                                        <div>

                                            <strong>

                                                {movie.title ||
                                                    "Untitled Movie"}

                                            </strong>


                                            <small>

                                                {Array.isArray(
                                                    movie.genre
                                                )
                                                    ? movie.genre.join(
                                                        ", "
                                                    )
                                                    : movie.genre ||
                                                      "No genre"}

                                            </small>

                                        </div>

                                    </div>


                                    {/* YEAR */}

                                    <span>

                                        {movie.year || "-"}

                                    </span>


                                    {/* RATING */}

                                    <span className="admin-rating">

                                        ⭐ {movie.rating || "0"}

                                    </span>


                                    {/* STATUS */}

                                    <span>

                                        {movie.trending ? (

                                            <span className="admin-status trending">

                                                Trending

                                            </span>

                                        ) : (

                                            <span className="admin-status">

                                                Normal

                                            </span>

                                        )}

                                    </span>


                                    {/* EDIT */}

                                    <Link
                                        to={`/admin/movies/edit/${movie._id}`}
                                        className="admin-edit-button"
                                    >

                                        Edit

                                    </Link>


                                </div>

                            ))}


                        </div>

                    )}

                </section>


            </section>

        </main>

    );

}


export default AdminDashboard;