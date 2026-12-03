
export const validateRegistrationFields = (req, res, next) => {

    const { name, registerNumber, password } = req.body ?? {};

    // Check required fields and their data types
    if (
        typeof name !== "string" ||
        typeof registerNumber !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, registration number and password are required"
        });
    }

    next();
};
