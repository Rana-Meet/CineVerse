
const axios = require("axios");

const tmdb = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
        Authorization: `Bearer ${process.env.TMDB_BEARER_TOKEN}`,
        accept: "application/json"
    },
    timeout: 30000
});

function formatMovie(movie) {
    return {
        id: movie.id,
        title: movie.title || movie.name || "Untitled",
        overview: movie.overview || "",
        releaseDate: movie.release_date || movie.first_air_date || "",
        year: (movie.release_date || movie.first_air_date || "").slice(0, 4),
        rating: movie.vote_average || 0,
        voteCount: movie.vote_count || 0,
        genreIds: movie.genre_ids || [],
        genres: (movie.genres || []).map((genre) => genre.name),
        poster: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : null,
        backdrop: movie.backdrop_path
            ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
            : null,
        runtime: movie.runtime || null,
        tagline: movie.tagline || "",
        status: movie.status || "",
        originalLanguage: movie.original_language || "",
        popularity: movie.popularity || 0
    };
}

async function getPopularMovies(page = 1) {
    const { data } = await tmdb.get("/movie/popular", {
        params: { page }
    });

    return {
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
        results: data.results.map(formatMovie)
    };
}

async function getTrendingMovies(page = 1) {
    const { data } = await tmdb.get("/trending/movie/week", {
        params: { page }
    });

    return {
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
        results: data.results.map(formatMovie)
    };
}

async function getTopRatedMovies(page = 1) {
    const { data } = await tmdb.get("/movie/top_rated", {
        params: { page }
    });

    return {
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
        results: data.results.map(formatMovie)
    };
}

async function searchMovies(query, page = 1) {
    const { data } = await tmdb.get("/search/movie", {
        params: {
            query,
            page,
            include_adult: false
        }
    });

    return {
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
        results: data.results.map(formatMovie)
    };
}

async function getMovieDetails(id) {
    const { data } = await tmdb.get(`/movie/${id}`, {
        params: {
            append_to_response: "credits,videos"
        }
    });

    const movie = formatMovie(data);

    movie.cast = (data.credits?.cast || []).slice(0, 12).map((person) => ({
        id: person.id,
        name: person.name,
        character: person.character || "",
        profile: person.profile_path
            ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
            : null
    }));

    movie.crew = (data.credits?.crew || [])
        .filter((person) => ["Director", "Writer"].includes(person.job))
        .map((person) => ({
            id: person.id,
            name: person.name,
            job: person.job
        }));

    movie.trailer = (data.videos?.results || []).find(
        (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            video.official
    ) || (data.videos?.results || []).find(
        (video) => video.site === "YouTube" && video.type === "Trailer"
    ) || null;

    return movie;
}

async function getGenres() {
    const { data } = await tmdb.get("/genre/movie/list");

    return data.genres;
}

async function discoverMovies({ page = 1, genre, year, sort = "popularity.desc" }) {
    const params = {
        page,
        sort_by: sort,
        include_adult: false
    };

    if (genre) params.with_genres = genre;
    if (year) params.primary_release_year = year;

    const { data } = await tmdb.get("/discover/movie", { params });

    return {
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
        results: data.results.map(formatMovie)
    };
}

module.exports = {
    getPopularMovies,
    getTrendingMovies,
    getTopRatedMovies,
    searchMovies,
    getMovieDetails,
    getGenres,
    discoverMovies
};