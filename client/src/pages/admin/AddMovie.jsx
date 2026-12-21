import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";

import {
    addAdminMovie
} from "../../services/adminService";


const initialForm = {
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


function AddMovie() {

    const navigate = useNavigate();

    const [form, setForm] =
        useState(initialForm);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    function handleChange(event) {

        const { name, value, type, checked } =
            event.target;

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

            setLoading(true);
            setError("");

            await addAdminMovie(form);

            alert(
                "Movie added successfully!"
            );

            navigate("/admin/movies");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to add movie."
            );

        } finally {

            setLoading(false);

        }
    }


    return (
        <div className="admin-layout">

            <AdminSidebar />


            <main className="admin-main">

                <AdminHeader
                    title="Add Movie"
                    description="Add a new movie to CineVerse."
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
                                <label>Movie Name *</label>

                                <input
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    placeholder="Avengers: Endgame"
                                    required
                                />
                            </div>


                            <div className="admin-field">
                                <label>Year</label>

                                <input
                                    type="number"
                                    name="year"
                                    value={form.year}
                                    onChange={handleChange}
                                    placeholder="2019"
                                />
                            </div>


                            <div className="admin-field">
                                <label>Rating</label>

                                <input
                                    type="number"
                                    name="rating"
                                    value={form.rating}
                                    onChange={handleChange}
                                    placeholder="8.5"
                                    min="0"
                                    max="10"
                                    step="0.1"
                                />
                            </div>


                            <div className="admin-field">
                                <label>Genre</label>

                                <input
                                    name="genre"
                                    value={form.genre}
                                    onChange={handleChange}
                                    placeholder="Action, Adventure, Drama"
                                />

                                <small>
                                    Separate genres with commas.
                                </small>
                            </div>


                            <div className="admin-field">
                                <label>Runtime</label>

                                <input
                                    name="runtime"
                                    value={form.runtime}
                                    onChange={handleChange}
                                    placeholder="181 min"
                                />
                            </div>

                        </div>

                    </div>


                    <div className="admin-form-section">

                        <h2>
                            Images
                        </h2>


                        <div className="admin-form-grid">

                            <div className="admin-field">
                                <label>Poster URL</label>

                                <input
                                    name="poster"
                                    value={form.poster}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                />
                            </div>


                            <div className="admin-field">
                                <label>Backdrop URL</label>

                                <input
                                    name="backdrop"
                                    value={form.backdrop}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                />
                            </div>

                        </div>

                    </div>


                    <div className="admin-form-section">

                        <h2>
                            Movie Details
                        </h2>


                        <div className="admin-form-grid">

                            <div className="admin-field">
                                <label>Director</label>

                                <input
                                    name="director"
                                    value={form.director}
                                    onChange={handleChange}
                                    placeholder="Director name"
                                />
                            </div>


                            <div className="admin-field">
                                <label>Cast</label>

                                <input
                                    name="cast"
                                    value={form.cast}
                                    onChange={handleChange}
                                    placeholder="Actor 1, Actor 2"
                                />
                            </div>


                            <div className="admin-field">
                                <label>Trailer URL</label>

                                <input
                                    name="trailer"
                                    value={form.trailer}
                                    onChange={handleChange}
                                    placeholder="https://youtube.com/..."
                                />
                            </div>


                            <div className="admin-field">
                                <label>Popularity</label>

                                <input
                                    type="number"
                                    name="popularity"
                                    value={form.popularity}
                                    onChange={handleChange}
                                    placeholder="100"
                                />
                            </div>


                            <div className="admin-field full">
                                <label>Overview</label>

                                <textarea
                                    name="overview"
                                    value={form.overview}
                                    onChange={handleChange}
                                    placeholder="Movie description..."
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
                                Mark as Trending Movie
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
                            disabled={loading}
                        >
                            {loading
                                ? "Adding..."
                                : "Add Movie"}
                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
}

export default AddMovie;