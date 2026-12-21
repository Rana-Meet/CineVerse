const mongoose = require("mongoose");
const Movie = require("../models/Movie");

function getPage(value) {
    const page = Number.parseInt(value, 10);

    return Number.isInteger(page) && page > 0 && page <= 500
        ? page
        : 1;
}

const PAGE_SIZE = 20;

async function getMovies(req, res, filter = {}, sort = {}) {
    const page = getPage(req.query.page);

    const movies = await Movie.find(filter)
        .sort(sort)
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);

    const total = await Movie.countDocuments(filter);

    res.json({
        page,
        totalPages: Math.ceil(total / PAGE_SIZE),
        totalResults: total,
        results: movies
    });
}

async function popular(req, res, next) {
    try {
        await getMovies(
            req,
            res,
            {},
            { popularity: -1, rating: -1 }
        );
    } catch (error) {
        next(error);
    }
}

async function trending(req, res, next) {
    try {
        await getMovies(
            req,
            res,
            { trending: true },
            { popularity: -1, rating: -1 }
        );
    } catch (error) {
        next(error);
    }
}

async function topRated(req, res, next) {
    try {
        await getMovies(
            req,
            res,
            {},
            { rating: -1, title: 1 }
        );
    } catch (error) {
        next(error);
    }
}

async function search(req, res, next) {
    try {
        const query = String(req.query.q || "").trim();

        if (!query) {
            return res.status(400).json({
                message: "Please provide a movie search query."
            });
        }

        if (query.length > 150) {
            return res.status(400).json({
                message: "Search query is too long."
            });
        }

        const filter = {
            title: { $regex: query, $options: "i" }
        };

        await getMovies(req, res, filter, { title: 1 });
    } catch (error) {
        next(error);
    }
}

async function details(req, res, next) {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid movie ID."
            });
        }

        const movie = await Movie.findById(id);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        res.json(movie);
    } catch (error) {
        next(error);
    }
}

async function genres(req, res, next) {
    try {
        const genres = await Movie.distinct("genre");

        res.json({
            genres: genres.flat().filter(Boolean).sort()
        });
    } catch (error) {
        next(error);
    }
}

async function discover(req, res, next) {
    try {
        const genre = req.query.genre
            ? String(req.query.genre).trim()
            : undefined;

        const year = req.query.year
            ? Number(req.query.year)
            : undefined;

        const allowedSorts = {
            "popularity.desc": { popularity: -1 },
            "popularity.asc": { popularity: 1 },
            "vote_average.desc": { rating: -1 },
            "primary_release_date.desc": { year: -1 },
            "primary_release_date.asc": { year: 1 }
        };

        const sort = allowedSorts[req.query.sort] ||
            { popularity: -1 };

        if (genre && genre.length > 100) {
            return res.status(400).json({
                message: "Invalid genre."
            });
        }

        if (
            year !== undefined &&
            (!Number.isInteger(year) || year < 1870 || year > 2100)
        ) {
            return res.status(400).json({
                message: "Invalid year."
            });
        }

        const filter = {};

        if (genre) {
            filter.genre = {
                $regex: `^${genre}$`,
                $options: "i"
            };
        }

        if (year !== undefined) {
            filter.year = year;
        }

        await getMovies(req, res, filter, sort);
    } catch (error) {
        next(error);
    }
}

async function getAllMovies(req, res, next) {
    try {
        const movies = await Movie.find()
            .sort({ createdAt: -1 });

        res.json({
            movies,
            totalResults: movies.length
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllMovies,
    popular,
    trending,
    topRated,
    search,
    details,
    genres,
    discover
};