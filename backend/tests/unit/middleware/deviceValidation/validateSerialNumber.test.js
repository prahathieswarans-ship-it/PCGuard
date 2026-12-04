
import test from "node:test";
import assert from "node:assert/strict";

import { validateSerialNumber } from "../../../../src/middleware/validation/device/validateSerialNumber.js";
// Reusable mock response
const createMockResponse = () => {

    const response = {
        statusCode: null,
        body: null
    };

    const res = {
        status(code) {
            response.statusCode = code;
            return this;
        },

        json(data) {
            response.body = data;
            return this;
        }
    };

    return { res, response };
};

// Reusable mock next function
const createMockNext = () => {

    let called = false;

    return {
        next: () => {
            called = true;
        },

        wasCalled: () => called
    };
};

// Test 1: Accept a valid serial number
test("should accept a valid serial number", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: "SN123456789"
        }
    };

    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, {}, next);

    // Assert
    assert.equal(wasCalled(), true);
});

// Test 2: Reject a missing serial number
test("should reject a missing serial number", () => {

    // Arrange
    const req = {
        body: {}
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number is required"
    );
    assert.equal(wasCalled(), false);
});

// Test 3: Reject a null serial number
test("should reject a null serial number", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: null
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number is required"
    );
    assert.equal(wasCalled(), false);
});

// Test 4: Reject an empty serial number
test("should reject an empty serial number", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: ""
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number is required"
    );
    assert.equal(wasCalled(), false);
});

// Test 5: Reject a whitespace-only serial number
test("should reject a whitespace-only serial number", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: "   "
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    // 1. Check the HTTP status code
    assert.equal(response.statusCode, 400);

    // 2. Check the success property\
    assert.equal(response.body.success, false);

    // 3. Check the error message
    assert.equal(
        response.body.message,
        "Device serial number cannot contain only whitespace"
    );

    // 4. Check whether next() was called
    assert.equal(wasCalled(), false);

});


// Test 6: Reject a non-string serial number
test("should reject a non-string serial number", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: 123456789
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Invalid device serial number. Serial number must be a string"
    );
    assert.equal(wasCalled(), false);
});

// Test 6
test("should reject invalid boolean data type", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: true
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Invalid device serial number. Serial number must be a string"
    );
    assert.equal(wasCalled(), false);
});




test("should reject invalid array data type", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: ["SN123456789"]
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Invalid device serial number. Serial number must be a string"
    );
    assert.equal(wasCalled(), false);
});




test("should reject invalid object data type", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: { serial: "SN123456789" }
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Invalid device serial number. Serial number must be a string"
    );
    assert.equal(wasCalled(), false);
});


// Test 7: Trim unnecessary whitespace from serial number
test("should trim unnecessary whitespace from serial number", () => {

    // Arrange
    const req = {
        body: {
            serialNumber: "   SN123456789   "
        }
    };

    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, {}, next);

    // Assert
    assert.equal(req.body.serialNumber, "SN123456789");
    assert.equal(wasCalled(), true);
});

test("should preserve internal whitespace in serial number", () => {
    // Arrange
    const req = {
        body: {
            serialNumber: "  SN 123 456  "
        }
    };

    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, {}, next);

    // Assert
    assert.equal(req.body.serialNumber, "SN 123 456");
    assert.equal(wasCalled(), true);
});

test("should reject tab and newline characters as serial number", () => {
    // Arrange
    const req = {
        body: {
            serialNumber: "\t\n"
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number cannot contain only whitespace"
    );
    assert.equal(wasCalled(), false);

});



test("should reject Unicode whitespace characters as serial number", () => {
    // Arrange
    const req = {
        body: {
            serialNumber: "\u00A0"
        }
    };

    const { res, response } = createMockResponse();
    const { next, wasCalled } = createMockNext();

    // Act
    validateSerialNumber(req, res, next);

    // Assert
    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number cannot contain only whitespace"
    );
    assert.equal(wasCalled(), false);

});