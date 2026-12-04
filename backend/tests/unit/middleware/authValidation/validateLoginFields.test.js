
import test from "node:test";
import assert from "node:assert/strict";

import { validateLoginFields } from "../../../../src/middleware/validation/auth/validateLoginFields.js";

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
test("validateLoginFields - should accept valid login fields", () => {

    const req = {
        body: {
            registerNumber: "123456789",
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    validateLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, true);
    assert.equal(res.statusCode, undefined);
});

// Test 2: Reject missing registration number
test("validateLoginFields - should reject a missing registration number", () => {

    const req = {
        body: {
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    validateLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

// Test 3: Reject missing password
test("validateLoginFields - should reject a missing password", () => {

    const req = {
        body: {
            registerNumber: "123456789"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    validateLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

// Test 4: Reject non-string registration number
test("validateLoginFields - should reject a non-string registration number", () => {

    const req = {
        body: {
            registerNumber: 123456789,
            password: "MyPassword123"
        }
    };

    const res = createResponse();
    let nextCalled = false;

    validateLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
});

// Test 5: Reject non-string password
test("validateLoginFields - should reject a non-string password", () => {

    const req = {
        body: {
            registerNumber: "123456789",
            password: 123456
        }
    };

    const res = createResponse();
    let nextCalled = false;

    validateLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
});

// Test 6: Handle missing request body
test("validateLoginFields - should handle a missing request body", () => {

    const req = {};

    const res = createResponse();
    let nextCalled = false;

    validateLoginFields(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});
