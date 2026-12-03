
export const registerDevice = (req, res) => {

    const {
        deviceName,
        category,
        brand,
        model,
        modelNumber,
        serialNumber
    } = req.body;

    // Set the initial registration status
    const status = "pending";

    return res.status(201).json({
        success: true,
        message: "Device registration submitted successfully. Waiting for admin approval.",
        data: {
            deviceName,
            category,
            brand,
            model,
            modelNumber,
            serialNumber,
            status
        }
    });
};
