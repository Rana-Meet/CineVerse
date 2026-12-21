const mongoose = require("mongoose");

const Watchlist = require("../models/Watchlist");
const Movie = require("../models/Movie");


// ========================================
// GET USER WATCHLIST
// ========================================

async function getWatchlist(req, res) {
    try {
        const watchlist = await Watchlist.find({
            user: req.user.userId
        })
            .populate("movie")
            .sort({ createdAt: -1 });

        const movies = watchlist
            .map((item) => item.movie)
            .filter((movie) => movie);

        res.status(200).json({
            results: movies
        });

    } catch (error) {
        console.error("Get watchlist error:", error);

        res.status(500).json({
            message: "Unable to load watchlist."
        });
    }
}


// ========================================
// ADD MOVIE TO WATCHLIST
// ========================================

async function addToWatchlist(req, res) {
    try {
        const { movieId } = req.body;

        if (!movieId) {
            return res.status(400).json({
                message: "Movie ID is required."
            });
        }

        if (!mongoose.Types.ObjectId.isValid(movieId)) {
            return res.status(400).json({
                message: "Invalid movie ID."
            });
        }

        const movie = await Movie.findById(movieId);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        const existing = await Watchlist.findOne({
            user: req.user.userId,
            movie: movieId
        });

        if (existing) {
            return res.status(409).json({
                message: "Movie is already in your watchlist."
            });
        }

        await Watchlist.create({
            user: req.user.userId,
            movie: movieId
        });

        res.status(201).json({
            message: "Movie added to watchlist."
        });

    } catch (error) {
        console.error("Add watchlist error:", error);

        res.status(500).json({
            message: "Unable to add movie to watchlist."
        });
    }
}


// ========================================
// REMOVE MOVIE FROM WATCHLIST
// ========================================

async function removeFromWatchlist(req, res) {
    try {
        const { movieId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(movieId)) {
            return res.status(400).json({
                message: "Invalid movie ID."
            });
        }

        const deleted = await Watchlist.findOneAndDelete({
            user: req.user.userId,
            movie: movieId
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Movie is not in your watchlist."
            });
        }

        res.status(200).json({
            message: "Movie removed from watchlist."
        });

    } catch (error) {
        console.error("Remove watchlist error:", error);

        res.status(500).json({
            message: "Unable to remove movie from watchlist."
        });
    }
}


// ========================================
// CHECK WHETHER MOVIE IS IN WATCHLIST
// ========================================

async function checkWatchlist(req, res) {
    try {
        const { movieId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(movieId)) {
            return res.status(400).json({
                message: "Invalid movie ID."
            });
        }

        const item = await Watchlist.findOne({
            user: req.user.userId,
            movie: movieId
        });

        res.status(200).json({
            inWatchlist: Boolean(item)
        });

    } catch (error) {
        console.error("Check watchlist error:", error);

        res.status(500).json({
            message: "Unable to check watchlist."
        });
    }
}


module.exports = {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    checkWatchlist
};