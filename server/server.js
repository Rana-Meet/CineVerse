
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = require("./app");
const movieRoutes = require("./routes/movieRoutes");

// Register movies route after app is initialized
app.use("/api/movies", movieRoutes);

const PORT = process.env.PORT || 5000;

const MONGO_URI =
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/moviehub";

// ========================================
// START SERVER
// ========================================

async function startServer() {
    try {
        await mongoose.connect(MONGO_URI);

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
