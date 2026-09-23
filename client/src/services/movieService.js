
import api from "./api";

export async function getPopularMovies(page = 1) {
    const { data } = await api.get("/movies/popular", {
        params: { page }
    });
    return data;
}

export async function getTrendingMovies(page = 1) {
    const { data } = await api.get("/movies/trending", {
        params: { page }
    });
    return data;
}

export async function getTopRatedMovies(page = 1) {
    const { data } = await api.get("/movies/top-rated", {
        params: { page }
    });
    return data;
}

export async function searchMovies(query, page = 1) {
    const { data } = await api.get("/movies/search", {
        params: { q: query, page }
    });
    return data;
}

export async function getMovieDetails(id) {
    const { data } = await api.get(`/movies/${id}`);
    return data;
}

export async function getGenres() {
    const { data } = await api.get("/movies/genres");
    return data;
}

export async function discoverMovies(filters = {}) {
    const { data } = await api.get("/movies/discover", {
        params: filters
    });
    return data;
}
