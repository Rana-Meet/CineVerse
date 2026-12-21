const express = require("express");
const router = express.Router();

const movieController = require("../controllers/movieController");

router.get("/popular", movieController.popular);
router.get("/trending", movieController.trending);
router.get("/top-rated", movieController.topRated);
router.get("/search", movieController.search);
router.get("/genres", movieController.genres);
router.get("/discover", movieController.discover);
router.get("/:id", movieController.details);
router.get("/", movieController.getAllMovies);


module.exports = router;