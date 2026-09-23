const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        year: Number,
        rating: {
            type: Number,
            default: 0
        },
        genre: {
            type: [String],
            default: []
        },
        runtime: String,
        poster: String,
        backdrop: String,
        overview: String,
        director: String,
        cast: {
            type: [String],
            default: []
        },
        trailer: String,
        popularity: {
            type: Number,
            default: 0
        },
        trending: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Movie", movieSchema);