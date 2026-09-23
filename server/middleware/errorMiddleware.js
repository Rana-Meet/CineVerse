function errorMiddleware(err, req, res, next) {
    console.error("API Error:", err.response?.status || err.message);

    if (err.response?.status === 404) {
        return res.status(404).json({
            message: "The requested movie or resource was not found."
        });
    }

    if (err.response?.status === 401 || err.response?.status === 403) {
        return res.status(502).json({
            message: "Movie data provider authentication failed. Check the server configuration."
        });
    }

    if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
        return res.status(504).json({
            message: "Movie data provider timed out. Please try again."
        });
    }

    if (err.response) {
        return res.status(502).json({
            message: "Movie data provider returned an error."
        });
    }

    return res.status(500).json({
        message: "An unexpected server error occurred."
    });
}

module.exports = errorMiddleware;