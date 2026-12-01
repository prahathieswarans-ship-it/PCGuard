
export const validateSerialNumber = (req, res, next) => {

    const { serialNumber } = req.body;

    // Check whether serial number is missing
    if (
        serialNumber === undefined ||
        serialNumber === null ||
        serialNumber === ""
    ) {
        return res.status(400).json({
            success: false,
            message: "Device serial number is required"
        });
    }

    // Check whether serial number is a string
    if (typeof serialNumber !== "string") {
        return res.status(400).json({
            success: false,
            message: "Invalid device serial number. Serial number must be a string"
        });
    }

    // Check whether serial number contains only whitespace
    if (serialNumber.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Device serial number cannot contain only whitespace"
        });
    }

    // Remove unnecessary whitespace
    req.body.serialNumber = serialNumber.trim();

    next();
};
