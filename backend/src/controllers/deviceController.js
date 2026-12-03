
import Device from "../models/Device.js";

export const registerDevice = async (req, res) => {

    try {

        const {
            deviceName,
            category,
            brand,
            model,
            modelNumber,
            serialNumber
        } = req.body;

        // Save device information in MongoDB
        const newDevice = await Device.create({
            deviceName,
            category,
            brand,
            model,
            modelNumber,
            serialNumber
        });

        return res.status(201).json({
            success: true,
            message: "Device registration submitted successfully. Waiting for admin approval.",
            data: newDevice
        });

    } catch (error) {

        console.error("Device registration failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to register device"
        });

    }
};
