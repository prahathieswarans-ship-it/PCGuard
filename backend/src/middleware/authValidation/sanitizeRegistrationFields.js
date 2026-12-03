
export const sanitizeRegistrationFields = (req, res, next) => {

    const { name, registerNumber, password } = req.body;

    // Remove unnecessary whitespace
    req.body.name = name.trim();
    req.body.registerNumber = registerNumber.trim();

    // Check for empty values
    if (
        !req.body.name ||
        !req.body.registerNumber ||
        !password.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, registration number and password cannot be empty"
        });
    }

    next();
};
