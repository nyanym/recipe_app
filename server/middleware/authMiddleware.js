// [GenAI Use] Prompt: "My recipe-sharing
// application uses session-based authentication with cookies.
// Implement authentication middleware that verifies
// whether a user is authenticated before allowing access to
// protected API routes."

// [GenAI Use] LLM Response Start

// **All of the code below**
// The middleware first checks whether the session contains
// a user ID. It then queries the database to verify that the
// corresponding user exists. Using select('username') limits
// the returned fields, preventing unnecessary retrieval of
// sensitive information such as the user's password.
//
// If authentication is successful, the retrieved user object
// is assigned to req.user. Calling next() passes control to
// the next middleware or route handler. Otherwise, the
// middleware terminates the request with an appropriate
// HTTP status code.

// [GenAI Use] LLM Response End

// [GenAI Use] Reflection: I compared the AI's implementation of the middleware
// with my existing authentication software. I gave it the context for this beforehand.
// After verifying the logic and that its structure fit with the existing backend software,
// I tested this code, and it worked.

const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
    try {

        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Not authenticated'
            });
        }

        const user = await User.findById(req.session.userId).select('username');

        if (!user) {
            return res.status(401).json({
                message: 'Not authenticated'
            });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({
            message: 'Authentication error'
        });
    }
}

module.exports = authMiddleware;