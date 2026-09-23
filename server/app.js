const express = require("express");
const cors = require("cors");

const movieRoutes = require("./routes/movieRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MovieHub API is running"
    });
});

app.use("/api/movies", movieRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "API route not found."
    });
});

app.use(errorMiddleware);

module.exports = app;