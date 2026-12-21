import api from "./api";


// =====================================================
// GET ADMIN/USER TOKEN
// =====================================================

function getUserToken() {

    return (
        localStorage.getItem("token") ||
        localStorage.getItem("userToken") ||
        localStorage.getItem("authToken")
    );

}


// =====================================================
// AUTH HEADERS
// =====================================================

function getAuthConfig() {

    const token =
        getUserToken();


    if (!token) {

        throw new Error(
            "Please login to rate this movie."
        );

    }


    return {

        headers: {

            Authorization:
                `Bearer ${token}`

        }

    };

}


// =====================================================
// GET MY RATING
// =====================================================

export async function getMyRating(movieId) {

    const { data } =
        await api.get(
            `/ratings/${movieId}`,
            getAuthConfig()
        );

    return data;

}


// =====================================================
// ADD RATING
// =====================================================

export async function addRating(
    movieId,
    rating
) {

    const { data } =
        await api.post(

            `/ratings/${movieId}`,

            {
                rating
            },

            getAuthConfig()

        );

    return data;

}


// =====================================================
// UPDATE RATING
// =====================================================

export async function updateRating(
    movieId,
    rating
) {

    const { data } =
        await api.put(

            `/ratings/${movieId}`,

            {
                rating
            },

            getAuthConfig()

        );

    return data;

}