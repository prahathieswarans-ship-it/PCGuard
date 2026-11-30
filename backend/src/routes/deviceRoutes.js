
import express from "express";
import { registerDevice } from "../controllers/deviceController.js";
import { validateCategory } from "../middleware/deviceValidation/validateCategory.js";
import { validateDeviceName } from "../middleware/deviceValidation/validateDeviceName.js";
import { validateBrand } from "../middleware/deviceValidation/validateBrand.js";
import { validateModel } from "../middleware/deviceValidation/validateModel.js";

const router = express.Router();

// Device registration route
router.post(
    "/",
    validateDeviceName,
    validateCategory,
    validateBrand,
    validateModel,
    registerDevice
);

export default router;
