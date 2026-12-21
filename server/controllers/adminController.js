const jwt = require("jsonwebtoken");
const Movie = require("../models/Movie");


// =====================================================
// ADMIN LOGIN
// =====================================================

async function login(req, res) {
    try {
        const { email, password } = req.body || {};

        // Required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        // ========================================
        // ADMIN CREDENTIALS
        // ========================================

        const ADMIN_EMAIL = "admin@gmail.com";
        const ADMIN_PASSWORD = "admin123";

        // ========================================
        // CHECK ADMIN LOGIN
        // ========================================

        if (
            email.trim().toLowerCase() !== ADMIN_EMAIL ||
            password !== ADMIN_PASSWORD
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid admin email or password."
            });
        }

        // ========================================
        // CREATE ADMIN JWT
        // ========================================

        const secret =
            process.env.ADMIN_JWT_SECRET ||
            "cineverse_admin_secret_2026";

        const token = jwt.sign(
            {
                email: ADMIN_EMAIL,
                role: "admin"
            },
            secret,
            {
                expiresIn: "1d"
            }
        );

        // ========================================
        // SUCCESS
        // ========================================

        return res.status(200).json({
            success: true,
            message: "Admin login successful.",

            token,

            admin: {
                email: ADMIN_EMAIL,
                name: "Administrator",
                role: "admin"
            }
        });

    } catch (error) {

        console.error("ADMIN LOGIN ERROR:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Server error during admin login."
        });
    }
}



// =====================================================
// ADMIN DASHBOARD
// =====================================================

async function dashboard(req, res) {
    try {

        // Get all movies
        const movies = await Movie.find()
            .sort({ createdAt: -1 })
            .limit(10);

        // Total movies
        const totalMovies = await Movie.countDocuments();

        // Trending movies
        const trendingMovies = await Movie.countDocuments({
            trending: true
        });

        // Calculate average rating
        const ratingResult = await Movie.aggregate([
            {
                $group: {
                    _id: null,
                    averageRating: {
                        $avg: "$rating"
                    }
                }
            }
        ]);

        const averageRating =
            ratingResult.length > 0
                ? Number(ratingResult[0].averageRating || 0).toFixed(1)
                : "0.0";


        return res.status(200).json({

            success: true,

            stats: {
                totalMovies,
                trendingMovies,
                averageRating
            },

            movies

        });

    } catch (error) {

        console.error("Dashboard error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to load admin dashboard.",

            stats: {
                totalMovies: 0,
                trendingMovies: 0,
                averageRating: "0.0"
            },

            movies: []

        });

    }
}


// =====================================================
// GET ALL MOVIES
// =====================================================

async function getMovies(req, res) {

    try {

        const movies = await Movie.find()
            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            count: movies.length,

            movies

        });

    } catch (error) {

        console.error("Get movies error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to get movies."

        });

    }

}



// =====================================================
// GET SINGLE MOVIE
// =====================================================

async function getMovie(req, res) {

    try {

        const movie = await Movie.findById(req.params.id);

        if (!movie) {

            return res.status(404).json({

                success: false,

                message: "Movie not found."

            });

        }


        return res.status(200).json({

            success: true,

            movie

        });

    } catch (error) {

        console.error("Get movie error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to get movie."

        });

    }

}



// =====================================================
// ADD MOVIE
// =====================================================

async function addMovie(req, res) {

    try {

        const movie = await Movie.create(req.body);

        return res.status(201).json({

            success: true,

            message: "Movie added successfully.",

            movie

        });

    } catch (error) {

        console.error("Add movie error:", error);

        return res.status(500).json({

            success: false,

            message: error.message || "Unable to add movie."

        });

    }

}



// =====================================================
// UPDATE MOVIE
// =====================================================

async function updateMovie(req, res) {

    try {

        const movie = await Movie.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );


        if (!movie) {

            return res.status(404).json({

                success: false,

                message: "Movie not found."

            });

        }


        return res.status(200).json({

            success: true,

            message: "Movie updated successfully.",

            movie

        });

    } catch (error) {

        console.error("Update movie error:", error);

        return res.status(500).json({

            success: false,

            message: error.message || "Unable to update movie."

        });

    }

}



// =====================================================
// DELETE MOVIE
// =====================================================

async function deleteMovie(req, res) {

    try {

        const movie = await Movie.findByIdAndDelete(
            req.params.id
        );


        if (!movie) {

            return res.status(404).json({

                success: false,

                message: "Movie not found."

            });

        }


        return res.status(200).json({

            success: true,

            message: "Movie deleted successfully."

        });

    } catch (error) {

        console.error("Delete movie error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to delete movie."

        });

    }

}



// =====================================================
// TOGGLE TRENDING
// =====================================================

async function toggleTrending(req, res) {

    try {

        const movie = await Movie.findById(
            req.params.id
        );


        if (!movie) {

            return res.status(404).json({

                success: false,

                message: "Movie not found."

            });

        }


        movie.trending = !movie.trending;

        await movie.save();


        return res.status(200).json({

            success: true,

            message: movie.trending
                ? "Movie added to trending."
                : "Movie removed from trending.",

            movie

        });

    } catch (error) {

        console.error("Toggle trending error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to update trending status."

        });

    }

}



// =====================================================
// EXPORT
// =====================================================

module.exports = {
    login,
    dashboard,
    getMovies,
    getMovie,
    addMovie,
    updateMovie,
    deleteMovie,
    toggleTrending
};