
import api from "./api";

// ==========================================
// REGISTER USER
// ==========================================
export async function registerUser(userData) {
    const { data } = await api.post(
        "/auth/register",
        userData
    );

    return data;
}

// ==========================================
// LOGIN USER
// ==========================================
export async function loginUser(credentials) {
    const { data } = await api.post(
        "/auth/login",
        credentials
    );

    if (data.token) {
        localStorage.setItem("token", data.token);
    }

    if (data.user) {
        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );
    }

    return data;
}

// ==========================================
// LOGOUT USER
// ==========================================
export function logoutUser() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

// ==========================================
// GET CURRENT USER
// ==========================================
export function getCurrentUser() {
    const user = localStorage.getItem("user");

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch (error) {
        localStorage.removeItem("user");
        return null;
    }
}

// ==========================================
// CHECK LOGIN
// ==========================================
export function isLoggedIn() {
    return Boolean(
        localStorage.getItem("token")
    );
}

// ==========================================
// GET TOKEN
// ==========================================
export function getToken() {
    return localStorage.getItem("token");
}
