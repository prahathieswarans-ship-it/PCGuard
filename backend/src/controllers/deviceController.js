
export const registerDevice = (req, res) => {

    const {
        deviceName,
        category,
        brand,
        model,
        modelNumber,
        serialNumber
    } = req.body;

    return res.status(201).json({
        success: true,
        message: "Device information received successfully",
        data: {
            deviceName,
            category,
            brand,
            model,
            modelNumber,
            serialNumber
        }
    });
};
