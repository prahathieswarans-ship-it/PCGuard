
export const sanitizeLoginFields = (req, res, next) => {

    const { registerNumber, password } = req.body;

    // Remove unnecessary whitespace around the registration number
    req.body.registerNumber = registerNumber.trim();

    // Check whether either field is empty
    if (
        !req.body.registerNumber ||
        !password.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Registration number and password cannot be empty"
        });
    }

    next();
};
