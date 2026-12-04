import { DEVICE_CATEGORIES } from "../../../constants/deviceCategories.js";

export const validateCategory = (req, res, next) => {

    const { category } = req.body;

    if (category === undefined || category === null || category === ""){
        return res.status(400).json({
            success: false,
            message: "Device category is required"
        });
    }

    if (typeof category !== "string"){
        return res.status(400).json({
            success: false,
            message: "Invalid device category. Category must be a string"
        });
    }

    if (category.trim() === "" ){
        return res.status(400).json({
            success: false,
            message: "Device category cannot contain only whitespace"
        });
    }

    req.body.category = category.trim();

    if (!DEVICE_CATEGORIES.includes(category)){
        return res.status(400).json({
            success: false,
            message: "Invalid device category"
        });
    }

    next();
};
