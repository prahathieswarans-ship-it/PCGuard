
export const validateDeviceName = (req, res, next) => {
    const { deviceName } = req.body;

    if (
        !deviceName ||
        typeof deviceName !== "string" ||
        !deviceName.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Device name is required"
        });
    }

    req.body.deviceName = deviceName.trim();

    next();
};
