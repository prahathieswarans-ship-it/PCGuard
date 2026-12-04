
import "dotenv/config";

import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";

import { generateToken } from "../../../../src/services/tokenService.js";
import {
    authenticateUser
} from "../../../../src/middleware/authMiddleware/authenticateUser.js";

test("Authentication Middleware", async (t) => {
    const testUser = {
        _id: "675a12345678901234567890",
        role: "student"
    };

    const validToken = generateToken(testUser);

    // Helper to simulate Express request and response
    const createMocks = (authorization) => {
        const req = {
            headers: {}
        };

        if (authorization !== undefined) {
            req.headers.authorization = authorization;
        }

        const res = {
            statusCode: null,
            responseBody: null,

            status(code) {
                this.statusCode = code;
                return this;
            },

            json(data) {
                this.responseBody = data;
                return this;
            }
        };

        let nextCalled = false;

        const next = () => {
            nextCalled = true;
        };

        return { req, res, next, getNextCalled: () => nextCalled };
    };

    await t.test("should authenticate a valid JWT", () => {
        const { req, res, next, getNextCalled } =
            createMocks(`Bearer ${validToken}`);

        authenticateUser(req, res, next);

        assert.equal(getNextCalled(), true);
        assert.deepEqual(req.user, {
            userId: testUser._id,
            role: testUser.role
        });
        assert.equal(res.statusCode, null);
    });

    await t.test("should reject a missing Authorization header", () => {
        const { req, res, next, getNextCalled } = createMocks();

        authenticateUser(req, res, next);

        assert.equal(res.statusCode, 401);
        assert.equal(getNextCalled(), false);
    });

    await t.test("should reject an invalid JWT", () => {
        const { req, res, next, getNextCalled } =
            createMocks("Bearer invalid.token.value");

        authenticateUser(req, res, next);

        assert.equal(res.statusCode, 401);
        assert.equal(getNextCalled(), false);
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

        const { req, res, next, getNextCalled } =
            createMocks(`Bearer ${expiredToken}`);

        authenticateUser(req, res, next);

        assert.equal(res.statusCode, 401);
        assert.equal(getNextCalled(), false);
    });

    await t.test("should reject a malformed Bearer header", () => {
        const { req, res, next, getNextCalled } =
            createMocks(`Bearer ${validToken} extra`);

        authenticateUser(req, res, next);

        assert.equal(res.statusCode, 401);
        assert.equal(getNextCalled(), false);
    });
});
