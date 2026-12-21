import { useEffect, useState } from "react";
import {
    useNavigate,
    useParams
} from "react-router-dom";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";

import {
    getAdminMovie,
    updateAdminMovie
} from "../../services/adminService";


const emptyForm = {
    title: "",
    year: "",
    rating: "",
    genre: "",
    runtime: "",
    poster: "",
    backdrop: "",
    overview: "",
    director: "",
    cast: "",
    trailer: "",
    popularity: "",
    trending: false
};


function EditMovie() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [form, setForm] =
        useState(emptyForm);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState("");


    useEffect(() => {

        async function loadMovie() {

            try {

                const data =
                    await getAdminMovie(id);

                const movie = data.movie;

                setForm({
                    title: movie.title || "",
                    year: movie.year || "",
                    rating: movie.rating || "",
                    genre: Array.isArray(movie.genre)
                        ? movie.genre.join(", ")
                        : movie.genre || "",
                    runtime: movie.runtime || "",
                    poster: movie.poster || "",
                    backdrop: movie.backdrop || "",
                    overview: movie.overview || "",
                    director: movie.director || "",
                    cast: Array.isArray(movie.cast)
                        ? movie.cast.join(", ")
                        : movie.cast || "",
                    trailer: movie.trailer || "",
                    popularity: movie.popularity || "",
                    trending: Boolean(movie.trending)
                });

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    "Unable to load movie."
                );

            } finally {

                setLoading(false);

            }
        }

        loadMovie();

    }, [id]);


    function handleChange(event) {

        const {
            name,
            value,
            type,
            checked
        } = event.target;

        setForm({
            ...form,
            [name]:
                type === "checkbox"
                    ? checked
                    : value
        });
    }


    async function handleSubmit(event) {

        event.preventDefault();

        try {

            setSaving(true);
            setError("");

            await updateAdminMovie(
                id,
                form
            );

            alert(
                "Movie updated successfully!"
            );

            navigate("/admin/movies");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to update movie."
            );

        } finally {

            setSaving(false);

        }
    }


    if (loading) {

        return (
            <div className="admin-layout">

                <AdminSidebar />

                <main className="admin-main">

                    <AdminHeader
                        title="Edit Movie"
                    />

                    <div className="admin-loading">
                        Loading movie...
                    </div>

                </main>

            </div>
        );
    }


    return (
        <div className="admin-layout">

            <AdminSidebar />


            <main className="admin-main">

                <AdminHeader
                    title="Edit Movie"
                    description="Update movie information."
                />


                <form
                    className="admin-form"
                    onSubmit={handleSubmit}
                >

                    {error && (
                        <div className="admin-error">
                            {error}
                        </div>
                    )}


                    <div className="admin-form-section">

                        <h2>
                            Basic Information
                        </h2>


                        <div className="admin-form-grid">

                            <div className="admin-field full">

                                <label>
                                    Movie Name *
                                </label>

                                <input
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Year
                                </label>

                                <input
                                    type="number"
                                    name="year"
                                    value={form.year}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Rating
                                </label>

                                <input
                                    type="number"
                                    name="rating"
                                    value={form.rating}
                                    onChange={handleChange}
                                    min="0"
                                    max="10"
                                    step="0.1"
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Genre
                                </label>

                                <input
                                    name="genre"
                                    value={form.genre}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Runtime
                                </label>

                                <input
                                    name="runtime"
                                    value={form.runtime}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>


                    <div className="admin-form-section">

                        <h2>
                            Movie Images
                        </h2>


                        <div className="admin-form-grid">

                            <div className="admin-field">

                                <label>
                                    Poster URL
                                </label>

                                <input
                                    name="poster"
                                    value={form.poster}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Backdrop URL
                                </label>

                                <input
                                    name="backdrop"
                                    value={form.backdrop}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>


                        <div className="admin-image-preview">

                            {form.poster && (
                                <img
                                    src={form.poster}
                                    alt="Poster preview"
                                />
                            )}

                        </div>

                    </div>


                    <div className="admin-form-section">

                        <h2>
                            Movie Details
                        </h2>


                        <div className="admin-form-grid">

                            <div className="admin-field">

                                <label>
                                    Director
                                </label>

                                <input
                                    name="director"
                                    value={form.director}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Cast
                                </label>

                                <input
                                    name="cast"
                                    value={form.cast}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Trailer URL
                                </label>

                                <input
                                    name="trailer"
                                    value={form.trailer}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field">

                                <label>
                                    Popularity
                                </label>

                                <input
                                    type="number"
                                    name="popularity"
                                    value={form.popularity}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="admin-field full">

                                <label>
                                    Overview
                                </label>

                                <textarea
                                    name="overview"
                                    value={form.overview}
                                    onChange={handleChange}
                                    rows="6"
                                />

                            </div>

                        </div>

                    </div>


                    <div className="admin-form-section">

                        <label className="admin-checkbox">

                            <input
                                type="checkbox"
                                name="trending"
                                checked={form.trending}
                                onChange={handleChange}
                            />

                            <span>
                                Trending Movie
                            </span>

                        </label>

                    </div>


                    <div className="admin-form-actions">

                        <button
                            type="button"
                            className="admin-secondary-button"
                            onClick={() =>
                                navigate("/admin/movies")
                            }
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="admin-primary-button"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : "Update Movie"}
                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
}

export default EditMovie;