import express from "express";
import { authenticateUser } from "../middleware/authentication/authenticateUser.js";
import { authorizeRole } from "../middleware/authentication/authorizeRole.js";

import { validateCategory } from "../middleware/validation/device/validateCategory.js";
import { validateDeviceName } from "../middleware/validation/device/validateDeviceName.js";
import { validateBrand } from "../middleware/validation/device/validateBrand.js";
import { validateModel } from "../middleware/validation/device/validateModel.js";
import { validateModelNumber } from "../middleware/validation/device/validateModelNumber.js";
import { validateSerialNumber } from "../middleware/validation/device/validateSerialNumber.js";

import { registerDevice } from "../controllers/deviceController.js";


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
