
import { registerStudent, loginStudent } from "../services/authService.js";

export const registerUser = async (req, res) => {

    try {

        const newUser = await registerStudent(req.body);

        return res.status(201).json({
            success: true,
            message: "Registration successful. Your account is awaiting admin approval.",
            data: {
                id: newUser._id,
                name: newUser.name,
                registerNumber: newUser.registerNumber,
                role: newUser.role,
                status: newUser.status
            }
        });

    } catch (error) {

        console.error("User registration failed:", error.message);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });

    }

};


export const loginUser = async (req, res) => {

    try {

        const { user, token } = await loginStudent(req.body);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    registerNumber: user.registerNumber,
                    role: user.role,
                    status: user.status
                }
            }
        });

    } catch (error) {

        console.error("User login failed:", error.message);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });

    }

};
