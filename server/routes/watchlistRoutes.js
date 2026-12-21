const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    checkWatchlist
} = require("../controllers/watchlistController");

const router = express.Router();


// Get current user's watchlist
router.get(
    "/",
    authMiddleware,
    getWatchlist
);


// Add movie
router.post(
    "/",
    authMiddleware,
    addToWatchlist
);


// Check movie
router.get(
    "/check/:movieId",
    authMiddleware,
    checkWatchlist
);


// Remove movie
router.delete(
    "/:movieId",
    authMiddleware,
    removeFromWatchlist
);


module.exports = router;