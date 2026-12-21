const jwt = require("jsonwebtoken");

// =====================================================
// ADMIN AUTHENTICATION MIDDLEWARE
// =====================================================

function adminMiddleware(req, res, next) {

    try {

        // Get Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Admin token is required."
            });
        }

        // Expected format:
        // Authorization: Bearer TOKEN

        const parts = authHeader.split(" ");

        if (
            parts.length !== 2 ||
            parts[0] !== "Bearer"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization format."
            });
        }

        const token = parts[1];

        // =====================================================
        // IMPORTANT:
        // Admin login uses ADMIN_JWT_SECRET
        // Therefore middleware MUST use the same secret.
        // =====================================================

        const secret =
            process.env.ADMIN_JWT_SECRET ||
            "cineverse_admin_secret_2026";

        // Verify token
        const decoded = jwt.verify(token, secret);

        // Check admin role
        if (decoded.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        // Store admin information
        req.admin = decoded;

        // Continue
        next();

    } catch (error) {

        console.error(
            "Admin middleware error:",
            error.message
        );

        return res.status(401).json({
            success: false,
            message: "Invalid or expired admin token."
        });
    }
}

module.exports = adminMiddleware;