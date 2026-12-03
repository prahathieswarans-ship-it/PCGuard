
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    registerNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select :false
    },

    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student"
    },

    status: {
        type: String,
        enum: ["pending", "active", "rejected"],
        default: "pending"
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;
