
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

console.log("Environment file:", path.join(__dirname, ".env"));
console.log("Mongo URI loaded:", Boolean(process.env.MONGO_URI));

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing. Check the .env file next to server.js.");
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();