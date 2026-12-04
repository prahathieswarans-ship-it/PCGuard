import express from "express";
import { authenticateUser } from "../middleware/authMiddleware/authenticateUser.js";
import { authorizeRole } from "../middleware/authMiddleware/authorizeRole.js";
import { registerDevice } from "../controllers/deviceController.js";
import { validateCategory } from "../middleware/deviceValidation/validateCategory.js";
import { validateDeviceName } from "../middleware/deviceValidation/validateDeviceName.js";
import { validateBrand } from "../middleware/deviceValidation/validateBrand.js";
import { validateModel } from "../middleware/deviceValidation/validateModel.js";
import { validateModelNumber } from "../middleware/deviceValidation/validateModelNumber.js";
import { validateSerialNumber } from "../middleware/deviceValidation/validateSerialNumber.js";


const router = express.Router();

// Device registration route

router.post(
    "/",
    authenticateUser,
    authorizeRole("student"),
    validateDeviceName,
    validateCategory,
    validateBrand,
    validateModel,
    validateModelNumber,
    validateSerialNumber,
    registerDevice
);

export default router;
