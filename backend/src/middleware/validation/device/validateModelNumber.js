export const validateModelNumber = (req, res, next) => {

    const { modelNumber } = req.body;

    if (
        modelNumber === undefined ||
        modelNumber === null ||
        modelNumber === ""
    )
    {
        return res.status(400).json({
            success: false,
            message: "Device model number is required"
        });
    }

    if (typeof modelNumber !== "string"){
        return res.status(400).json({
            success:false,
            message: "Invalid device model number. Model number must be a string"
        });
    }

    if (modelNumber.trim() === ""){
        return res.status(400).json({
            success:false,
            message: "Device model number cannot contain only whitespace"
        });
    }
    req.body.modelNumber = modelNumber.trim();
    next();
};
