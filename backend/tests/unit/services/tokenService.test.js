
import "dotenv/config";
import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";


import {
    verifyToken,generateToken
} from "../../../src/services/tokenService.js";

test("Token Service", async (t) => {
    const testUser = {
        _id: "675a12345678901234567890",
        role: "student"
    };

    let generatedToken;

    await t.test("should generate a valid JWT", () => {
        generatedToken = generateToken(testUser);

        assert.equal(typeof generatedToken, "string");
        assert.ok(generatedToken.length > 0);
    });

    await t.test("should verify a valid JWT", () => {
        const decoded = verifyToken(generatedToken);

        assert.equal(decoded.userId, testUser._id);
        assert.equal(decoded.role, testUser.role);
    });

    await t.test("should reject an invalid JWT", () => {
        assert.throws(
            () => verifyToken("invalid.token.value")
        );
    });

    await t.test("should reject an expired JWT", () => {
        const expiredToken = jwt.sign(
            {
                userId: testUser._id,
                role: testUser.role
            },
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: "-1s"
            }
        );

        assert.throws(
            () => verifyToken(expiredToken),
            { name: "TokenExpiredError" }
        );
    });
});

