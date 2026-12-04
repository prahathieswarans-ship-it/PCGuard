import User from "../models/User.js";
import "dotenv/config";
import { hashPassword, verifyPassword } from "./passwordService.js";
import { generateToken } from "./tokenService.js";

export const registerStudent = async ({ name, registerNumber, password }) => {

    // Check for an existing registration number
    const existingUser = await User.findOne({ registerNumber });

    if (existingUser) {
        const error = new Error("Registration number is already registered");
        error.statusCode = 409;
        throw error;
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // Create the student account
    const newUser = await User.create({
        name,
        registerNumber,
        password: hashedPassword,
        role: "student",
        status: "pending"
    });

    return newUser;
};

export const loginStudent = async ({ registerNumber, password }) => {

    // Find the student account and include its password hash
    const user = await User.findOne({ registerNumber }).select("+password");

    // Check whether the account exists
    if (!user) {
        const error = new Error("Invalid registration number or password");
        error.statusCode = 401;
        throw error;
    }

    // Verify the submitted password
    const isPasswordValid = await verifyPassword(user.password, password);

    if (!isPasswordValid) {
        const error = new Error("Invalid registration number or password");
        error.statusCode = 401;
        throw error;
    }

    // Check whether the account is approved
    if (user.status !== "active") {
        const error = new Error(
            user.status === "pending"
                ? "Your account is awaiting admin approval"
                : "Your account has been rejected"
        );

        error.statusCode = 403;
        throw error;
    }

    // Generate an authentication token
    const token = generateToken(user);

    return { user, token };
};
