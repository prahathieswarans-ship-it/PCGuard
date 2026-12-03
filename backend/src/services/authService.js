
import User from "../models/User.js";
import { hashPassword } from "./passwordService.js";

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
