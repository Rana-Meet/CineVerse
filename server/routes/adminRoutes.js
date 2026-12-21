
const express = require("express");

const adminController = require("../controllers/adminController");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// ========================================
// PUBLIC ADMIN LOGIN
// ========================================

router.post(
    "/login",
    adminController.login
);

// ========================================
// PROTECTED ADMIN ROUTES
// ========================================

router.get(
    "/dashboard",
    adminMiddleware,
    adminController.dashboard
);

router.get(
    "/movies",
    adminMiddleware,
    adminController.getMovies
);

router.get(
    "/movies/:id",
    adminMiddleware,
    adminController.getMovie
);

router.post(
    "/movies",
    adminMiddleware,
    adminController.addMovie
);

router.put(
    "/movies/:id",
    adminMiddleware,
    adminController.updateMovie
);

router.delete(
    "/movies/:id",
    adminMiddleware,
    adminController.deleteMovie
);

router.patch(
    "/movies/:id/trending",
    adminMiddleware,
    adminController.toggleTrending
);

module.exports = router;
