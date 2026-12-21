const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        movie: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Movie",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Same movie cannot be added twice by the same user
watchlistSchema.index(
    { user: 1, movie: 1 },
    { unique: true }
);

module.exports = mongoose.model("Watchlist", watchlistSchema);