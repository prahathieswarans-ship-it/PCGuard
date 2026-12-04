
import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

import {
    validateRegistrationFields
} from "../middleware/validation/auth/validateRegistrationFields.js";

import {
    sanitizeRegistrationFields
} from "../middleware/validation/auth/sanitizeRegistrationFields.js";

import {
    validateLoginFields
} from "../middleware/validation/auth/validateLoginFields.js";

import {
    sanitizeLoginFields
} from "../middleware/validation/auth/sanitizeLoginFields.js";

const router = express.Router();

// Student registration
router.post(
    "/register",
    validateRegistrationFields,
    sanitizeRegistrationFields,
    registerUser
);

router.post(
    "/login",
    validateLoginFields,
    sanitizeLoginFields,
    loginUser
);

export default router;

