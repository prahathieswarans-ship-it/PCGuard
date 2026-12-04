
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generateQRCode } from "../../../src/services/qrCodeService.js";

describe("QR Code Service", () => {

    it("should generate a QR code as a Buffer", async () => {
        const verificationUrl = "https://example.com/verify/PCG123";

        const qrCodeBuffer = await generateQRCode(verificationUrl);

        assert.ok(Buffer.isBuffer(qrCodeBuffer));
    });

    it("should generate a valid PNG image", async () => {
        const verificationUrl = "https://example.com/verify/PCG123";

        const qrCodeBuffer = await generateQRCode(verificationUrl);

        const pngSignature = Buffer.from([
            0x89, 0x50, 0x4E, 0x47,
            0x0D, 0x0A, 0x1A, 0x0A
        ]);

        assert.deepEqual(
            qrCodeBuffer.subarray(0, 8),
            pngSignature
        );
    });

    it("should reject an empty verification URL", async () => {
        await assert.rejects(
            generateQRCode(""),
            /QR code generation failed/
        );
    });

    it("should reject an invalid verification URL type", async () => {
        await assert.rejects(
            generateQRCode(123),
            /QR code generation failed/
        );
    });

});
