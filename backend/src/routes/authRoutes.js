
import express from "express";
import { registerUser } from "../controllers/authController.js";

import {
    validateRegistrationFields
} from "../middleware/authValidation/validateRegistrationFields.js";

import {
    sanitizeRegistrationFields
} from "../middleware/authValidation/sanitizeRegistrationFields.js";

const router = express.Router();

// Student registration
router.post(
    "/register",
    validateRegistrationFields,
    sanitizeRegistrationFields,
    registerUser
);

export default router;

