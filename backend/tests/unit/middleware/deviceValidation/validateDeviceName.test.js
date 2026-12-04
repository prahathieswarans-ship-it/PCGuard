
import test from "node:test";
import assert from "node:assert/strict";

import { validateDeviceName } from "../../../../src/middleware/deviceValidation/validateDeviceName.js";

test("should accept a valid device name", () => {

    // Arrange
    const req = {
        body: {
            deviceName: "HP Pavilion Laptop"
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    // Act
    validateDeviceName(req, {}, next);

    // Assert
    assert.equal(nextCalled, true);

    assert.equal(
        req.body.deviceName,
        "HP Pavilion Laptop"
    );
});


test("should reject the missing device name ", () => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body:{}
    }

    const res = {
        status: (code) => {
            statusCode = code;
            return res;
        },

        json: (data) => {
            responseBody = data;
            return res;
        }
    };


    const next = () => {
        nextCalled = true;
    }

    // act
    validateDeviceName(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device name is required");
});

test("should reject an empty device name",() => {


    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            deviceName: ""
        }
    };

    const res = {
        status: (code) => {
            statusCode = code;
            return res;
        },

        json: (data) => {
            responseBody = data;
            return res;
        }
    };


    const next = () => {
        nextCalled = true;
    }

    // act
    validateDeviceName(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device name is required");
});

test("should reject a whitespace-only device name", () => {

    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            deviceName: "      "
        }
    };

    const res = {
        status: (code) => {
            statusCode = code;
            return res;
        },

        json: (data) => {
            responseBody = data;
            return res;
        }
    };


    const next = () => {
        nextCalled = true;
    }

    // act
    validateDeviceName(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device name is required");
});

test("should reject a non-string device name",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            deviceName: 1234
        }
    };

    const res = {
        status: (code) => {
            statusCode = code;
            return res;
        },

        json: (data) => {
            responseBody = data;
            return res;
        }
    };


    const next = () => {
        nextCalled = true;
    }

    // act
    validateDeviceName(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device name is required");
});

test("should trim unnecessary whitespace from device name",() => {
    let nextCalled = false;

    // arrange
    const req = {
        body: {
            deviceName: "   HP Pavilion Laptop     "
        }
    };

    const next = () => {
        nextCalled = true;
    }

    // act
    validateDeviceName(req,{},next);

    // Assert
    assert.equal(nextCalled,true);
    assert.equal(
        req.body.deviceName,
        "HP Pavilion Laptop"
    );
})
