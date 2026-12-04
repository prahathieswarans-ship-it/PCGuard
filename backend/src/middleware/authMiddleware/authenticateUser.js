
import { verifyToken } from "../../services/tokenService.js";

export const authenticateUser = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Check whether the Authorization header exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required"
            });
        }

        // Extract the token
        const [scheme, token, ...extraParts] = authHeader.split(" ");

        if (
            scheme !== "Bearer" ||
            !token ||
            extraParts.length > 0
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication header"
            });
        }


        // Verify the token
        const decoded = verifyToken(token);

        // Attach authenticated user information to the request
        req.user = {
            userId: decoded.userId,
            role: decoded.role
        };

        next();

    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token"
            });
        }

        console.error("Authentication middleware failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
