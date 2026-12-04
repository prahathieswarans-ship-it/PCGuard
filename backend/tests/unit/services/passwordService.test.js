
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
    hashPassword,
    verifyPassword
} from "../../../src/services/passwordService.js";

describe("Password Service", () => {

    it("should hash a password", async () => {
        const password = "MyPassword@123";

        const hashedPassword = await hashPassword(password);

        assert.ok(typeof hashedPassword === "string");
        assert.notEqual(hashedPassword, password);
        assert.ok(hashedPassword.startsWith("$argon2id$"));
    });

    it("should generate different hashes for the same password", async () => {
        const password = "MyPassword@123";

        const firstHash = await hashPassword(password);
        const secondHash = await hashPassword(password);

        assert.notEqual(firstHash, secondHash);
    });

    it("should verify the correct password", async () => {
        const password = "MyPassword@123";

        const hashedPassword = await hashPassword(password);

        const isValid = await verifyPassword(hashedPassword, password);

        assert.equal(isValid, true);
    });

    it("should reject an incorrect password", async () => {
        const password = "MyPassword@123";
        const incorrectPassword = "WrongPassword@123";

        const hashedPassword = await hashPassword(password);

        const isValid = await verifyPassword(
            hashedPassword,
            incorrectPassword
        );

        assert.equal(isValid, false);
    });

});
