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
            deviceName: deviceName.trim(),
            category,
            brand: brand.trim(),
            model: model.trim(),
            modelNumber: modelNumber?.trim() || null,
            serialNumber: serialNumber?.trim() || null
        }
    });
};
