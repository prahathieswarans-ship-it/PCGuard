import test from "node:test";
import assert from "node:assert/strict";

import { validateBrand } from "../../../../src/middleware/validation/device/validateBrand.js";


test("should accept a valid device brand", () => {

    // Arrange
    const req = {
        body: {
            brand: "HP"
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    // Act
    validateBrand(req,{},next)

    // Assert
    assert.equal(nextCalled, true);
    assert.equal(req.body.brand,"HP");
});

test("should reject the missing device brand", () => {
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
    validateBrand(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device brand is required");
});

test("should reject an empty device brand",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            brand: ""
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
    validateBrand(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device brand is required");

});

test("should reject a whitespace-only device brand",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            brand: "        "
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
    validateBrand(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device brand is required");

});

test("should reject a non-string device brand",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            brand: 1234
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
    validateBrand(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device brand is required");

});

test("should trim unnecessary whitespace from device brand", () => {

    // Arrange
    const req = {
        body: {
            brand: "   Lenovo   "
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    // Act
    validateBrand(req,{},next)

    // Assert
    assert.equal(nextCalled, true);
    assert.equal(req.body.brand,"Lenovo");
});
