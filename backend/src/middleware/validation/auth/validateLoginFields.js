
export const validateLoginFields = (req, res, next) => {

    const { registerNumber, password } = req.body ?? {};

    // Check whether both fields are strings
    if (
        typeof registerNumber !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Registration number and password are required"
        });
    }

    next();
};
