
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

// Define the device schema
const deviceSchema = new mongoose.Schema({
    pcguardId: {
        type: String,
        required: true,
        unique: true,
        immutable: true,
        default: () => `PCG-${randomUUID().replaceAll("-", "").toUpperCase()}`
    },
    deviceName: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    brand: {
        type: String,
        required: true,
        trim: true
    },

    model: {
        type: String,
        required: true,
        trim: true
    },

    modelNumber: {
        type: String,
        required: true,
        trim: true
    },

    serialNumber: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    }

}, {
    timestamps: true
});

// Create the Device model
const Device = mongoose.model("Device", deviceSchema);

export default Device;
