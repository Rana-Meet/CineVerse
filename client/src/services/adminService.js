import api from "./api";


// =====================================================
// ADMIN LOGIN
// =====================================================

export async function adminLogin(credentials) {

    const { data } = await api.post(
        "/admin/login",
        credentials
    );

    if (data.token) {
        localStorage.setItem(
            "adminToken",
            data.token
        );
    }

    if (data.admin) {
        localStorage.setItem(
            "admin",
            JSON.stringify(data.admin)
        );
    }

    return data;
}


// =====================================================
// ADMIN LOGOUT
// =====================================================

export function adminLogout() {

    localStorage.removeItem("adminToken");

    localStorage.removeItem("admin");

}


// =====================================================
// GET ADMIN TOKEN
// =====================================================

export function getAdminToken() {

    return localStorage.getItem(
        "adminToken"
    );

}


// =====================================================
// CHECK ADMIN LOGIN
// =====================================================

export function isAdminLoggedIn() {

    return Boolean(
        localStorage.getItem("adminToken")
    );

}


// =====================================================
// GET ADMIN DASHBOARD
// =====================================================

export async function getAdminDashboard() {

    const token = getAdminToken();

    const { data } = await api.get(
        "/admin/dashboard",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}


// =====================================================
// GET ALL MOVIES
// =====================================================

export async function getAdminMovies() {

    const token = getAdminToken();

    const { data } = await api.get(
        "/admin/movies",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}


// =====================================================
// GET SINGLE MOVIE
// =====================================================

export async function getAdminMovie(id) {

    const token = getAdminToken();

    const { data } = await api.get(
        `/admin/movies/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}


// =====================================================
// ADD MOVIE
// =====================================================

export async function addAdminMovie(movieData) {

    const token = getAdminToken();

    const { data } = await api.post(
        "/admin/movies",
        movieData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}


// =====================================================
// UPDATE MOVIE
// =====================================================

export async function updateAdminMovie(
    id,
    movieData
) {

    const token = getAdminToken();

    const { data } = await api.put(
        `/admin/movies/${id}`,
        movieData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}


// =====================================================
// DELETE MOVIE
// =====================================================

export async function deleteAdminMovie(id) {

    const token = getAdminToken();

    const { data } = await api.delete(
        `/admin/movies/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}


// =====================================================
// TOGGLE TRENDING
// =====================================================

export async function toggleAdminTrending(id) {

    const token = getAdminToken();

    const { data } = await api.patch(
        `/admin/movies/${id}/trending`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;

}