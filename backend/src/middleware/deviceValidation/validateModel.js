export const validateModel = (req, res, next) => {
    const { model } = req.body;

    if (model === undefined || model === null || model === "") {

        return res.status(400).json({
            success: false,
            message: "Device model is required"
        });
    }

    if (typeof model !== "string") {
        return res.status(400).json({
            success: false,
            message: "Invalid device model name. Model must be a string"
        });
    }

    if (!model.trim()) {

        return res.status(400).json({
            success: false,
            message: "Device model cannot contain only whitespace"
        });
    }

    req.body.model = model.trim();


    next();
};
