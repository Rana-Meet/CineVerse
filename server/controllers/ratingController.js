const mongoose = require("mongoose");

const Rating = require("../models/Rating");
const Movie = require("../models/Movie");


// =====================================================
// GET MY RATING
// =====================================================

async function getMyRating(req, res) {

    try {

        const movieId = req.params.movieId;

        const userId =
            req.user.id ||
            req.user._id ||
            req.user.userId;


        // Validate user
        if (!userId) {

            return res.status(401).json({
                success: false,
                message: "User ID not found in token."
            });

        }


        // Validate movie ID
        if (
            !mongoose.Types.ObjectId.isValid(movieId)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid movie ID."
            });

        }


        const rating =
            await Rating.findOne({
                user: userId,
                movie: movieId
            });


        // User has not rated this movie
        if (!rating) {

            return res.status(404).json({
                success: false,
                rated: false,
                message: "You have not rated this movie yet."
            });

        }


        return res.status(200).json({

            success: true,

            rated: true,

            rating: rating.rating

        });

    } catch (error) {

        console.error(
            "Get my rating error:",
            error
        );


        return res.status(500).json({

            success: false,

            message: "Unable to get your rating."

        });

    }
}



// =====================================================
// ADD RATING
// =====================================================

async function addRating(req, res) {

    try {

        const movieId = req.params.movieId;

        const { rating } = req.body;


        const userId =
            req.user.id ||
            req.user._id ||
            req.user.userId;


        // =================================================
        // CHECK USER
        // =================================================

        if (!userId) {

            return res.status(401).json({

                success: false,

                message: "User ID not found in token."

            });

        }


        // =================================================
        // CHECK MOVIE ID
        // =================================================

        if (
            !mongoose.Types.ObjectId.isValid(movieId)
        ) {

            return res.status(400).json({

                success: false,

                message: "Invalid movie ID."

            });

        }


        // =================================================
        // CHECK RATING
        // =================================================

        const numericRating =
            Number(rating);


        if (
            !Number.isFinite(numericRating) ||
            numericRating < 1 ||
            numericRating > 10
        ) {

            return res.status(400).json({

                success: false,

                message: "Rating must be between 1 and 10."

            });

        }


        // =================================================
        // CHECK MOVIE EXISTS
        // =================================================

        const movie =
            await Movie.findById(movieId);


        if (!movie) {

            return res.status(404).json({

                success: false,

                message: "Movie not found."

            });

        }


        // =================================================
        // CHECK EXISTING RATING
        // =================================================

        const existingRating =
            await Rating.findOne({
                user: userId,
                movie: movieId
            });


        if (existingRating) {

            return res.status(409).json({

                success: false,

                message:
                    "You have already rated this movie. Please update your rating."

            });

        }


        // =================================================
        // CREATE RATING
        // =================================================

        const newRating =
            await Rating.create({

                user: userId,

                movie: movieId,

                rating: numericRating

            });


        return res.status(201).json({

            success: true,

            message:
                "Rating submitted successfully.",

            rating:
                newRating.rating

        });

    } catch (error) {

        console.error(
            "Add rating error:",
            error
        );


        // Duplicate key protection
        if (error.code === 11000) {

            return res.status(409).json({

                success: false,

                message:
                    "You have already rated this movie."

            });

        }


        return res.status(500).json({

            success: false,

            message:
                "Unable to submit rating."

        });

    }
}



// =====================================================
// UPDATE RATING
// =====================================================

async function updateRating(req, res) {

    try {

        const movieId =
            req.params.movieId;


        const { rating } =
            req.body;


        const userId =
            req.user.id ||
            req.user._id ||
            req.user.userId;


        // =================================================
        // CHECK USER
        // =================================================

        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User ID not found in token."

            });

        }


        // =================================================
        // CHECK MOVIE ID
        // =================================================

        if (
            !mongoose.Types.ObjectId.isValid(movieId)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid movie ID."

            });

        }


        // =================================================
        // CHECK RATING
        // =================================================

        const numericRating =
            Number(rating);


        if (
            !Number.isFinite(numericRating) ||
            numericRating < 1 ||
            numericRating > 10
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Rating must be between 1 and 10."

            });

        }


        // =================================================
        // UPDATE USER RATING
        // =================================================

        const updatedRating =
            await Rating.findOneAndUpdate(

                {
                    user: userId,
                    movie: movieId
                },

                {
                    rating: numericRating
                },

                {
                    new: true,
                    runValidators: true
                }

            );


        if (!updatedRating) {

            return res.status(404).json({

                success: false,

                message:
                    "You have not rated this movie yet."

            });

        }


        return res.status(200).json({

            success: true,

            message:
                "Rating updated successfully.",

            rating:
                updatedRating.rating

        });

    } catch (error) {

        console.error(
            "Update rating error:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                "Unable to update rating."

        });

    }
}



module.exports = {

    getMyRating,

    addRating,

    updateRating

};