
import test from "node:test";
import assert from "node:assert/strict";

import { sanitizeLoginFields } from "../../../../src/middleware/validation/auth/sanitizeLoginFields.js";
// Helper function to create mock Express response objects
const createResponse = () => {
    const res = {};

    res.status = (statusCode) => {
        res.statusCode = statusCode;
        return res;
    };

    res.json = (data) => {
        res.body = data;
        return res;
    };

    return res;
};

// Test 1: Accept valid login fields
test("sanitizeLoginFields - should accept valid login fields", () => {

    const req = {
        body: {
            registerNumber: "123456789",
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, true);
    assert.equal(res.statusCode, undefined);
});

// Test 2: Trim unnecessary whitespace from registration number
test("sanitizeLoginFields - should trim registration number", () => {

    const req = {
        body: {
            registerNumber: "  123456789  ",
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(req.body.registerNumber, "123456789");
    assert.equal(nextCalled, true);
});

// Test 3: Reject an empty registration number
test("sanitizeLoginFields - should reject an empty registration number", () => {

    const req = {
        body: {
            registerNumber: "",
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

// Test 4: Reject a whitespace-only registration number
test("sanitizeLoginFields - should reject a whitespace-only registration number", () => {

    const req = {
        body: {
            registerNumber: "   ",
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

// Test 5: Reject an empty password
test("sanitizeLoginFields - should reject an empty password", () => {

    const req = {
        body: {
            registerNumber: "123456789",
            password: ""
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

// Test 6: Reject a whitespace-only password
test("sanitizeLoginFields - should reject a whitespace-only password", () => {

    const req = {
        body: {
            registerNumber: "123456789",
            password: "   "
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

// Test 7: Preserve intentional whitespace in password
test("sanitizeLoginFields - should not modify the password", () => {

    const originalPassword = " MyPassword123 ";

    const req = {
        body: {
            registerNumber: "123456789",
            password: originalPassword
        }
    };

    const res = createResponse();
    let nextCalled = false;

    sanitizeLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(req.body.password, originalPassword);
    assert.equal(nextCalled, true);
});
