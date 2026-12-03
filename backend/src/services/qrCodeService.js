
import QRCode from "qrcode";

// Generate a QR code as a PNG buffer
export const generateQRCode = async (verificationUrl) => {
    try {
        const qrCodeBuffer = await QRCode.toBuffer(verificationUrl, {
            type: "png",
            errorCorrectionLevel: "H",
            width: 400,
            margin: 2
        });

        return qrCodeBuffer;

    } catch (error) {
        throw new Error(`QR code generation failed: ${error.message}`);
    }
};
