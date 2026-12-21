const express = require("express");

const router =
    express.Router();

const authMiddleware =
    require("../middleware/authMiddleware");

const {
    getMyRating,
    addRating,
    updateRating
} = require("../controllers/ratingController");


// =====================================================
// GET MY RATING
// GET /api/ratings/:movieId
// =====================================================

router.get(
    "/:movieId",
    authMiddleware,
    getMyRating
);


// =====================================================
// ADD RATING
// POST /api/ratings/:movieId
// =====================================================

router.post(
    "/:movieId",
    authMiddleware,
    addRating
);


// =====================================================
// UPDATE RATING
// PUT /api/ratings/:movieId
// =====================================================

router.put(
    "/:movieId",
    authMiddleware,
    updateRating
);


module.exports = router;