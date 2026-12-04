
import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

import {
    validateRegistrationFields
} from "../middleware/authValidation/validateRegistrationFields.js";

import {
    sanitizeRegistrationFields
} from "../middleware/authValidation/sanitizeRegistrationFields.js";

import {
    validateLoginFields
} from "../middleware/authValidation/validateLoginFields.js";

import {
    sanitizeLoginFields
} from "../middleware/authValidation/sanitizeLoginFields.js";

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

