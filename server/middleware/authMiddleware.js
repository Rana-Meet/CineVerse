const jwt = require("jsonwebtoken");


// =====================================================
// USER AUTHENTICATION MIDDLEWARE
// =====================================================

function authMiddleware(req, res, next) {

    try {

        const authHeader =
            req.headers.authorization;


        // No Authorization header
        if (!authHeader) {

            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });

        }


        // Check Bearer token
        if (!authHeader.startsWith("Bearer ")) {

            return res.status(401).json({
                success: false,
                message: "Invalid authorization format."
            });

        }


        const token =
            authHeader.split(" ")[1];


        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Authentication token missing."
            });

        }


        // Use the SAME JWT_SECRET as your normal user login
        const secret =
            process.env.JWT_SECRET ||
            "moviehub_secret_key_2026";


        const decoded =
            jwt.verify(token, secret);


        /*
         * Your user login should put the user ID
         * inside the JWT.
         *
         * Example:
         *
         * {
         *     id: user._id,
         *     email: user.email
         * }
         */


        req.user = decoded;


        next();

    } catch (error) {

        console.error(
            "User authentication error:",
            error.message
        );


        return res.status(401).json({
            success: false,
            message: "Invalid or expired user token."
        });

    }
}


module.exports = authMiddleware;