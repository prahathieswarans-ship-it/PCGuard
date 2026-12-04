
export const authorizeRole = (allowedRole) => {

    return (req, res, next) => {

        // Check whether the user is authenticated
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication is required"
            });
        }

        // Check whether the authenticated user has the required role
        if (req.user.role !== allowedRole) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to access this resource"
            });
        }

        // Allow the request to continue
        next();
    };
};
