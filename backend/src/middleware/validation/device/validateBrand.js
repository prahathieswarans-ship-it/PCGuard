
export const validateBrand = (req, res, next) => {

    const { brand } = req.body;

    if (
        !brand ||
        typeof brand !== "string" ||
        !brand.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Device brand is required"
        });
    }

    req.body.brand = brand.trim();

    next();
};
