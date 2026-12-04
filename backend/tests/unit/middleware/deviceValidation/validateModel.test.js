
import test from "node:test";
import assert from "node:assert/strict";

import { validateModel } from "../../../../src/middleware/validation/device/validateModel.js";

test("should accept a valid model name", () => {

    // Arrange
    const req = {
        body: {
            model: "Pavilion 15"
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    // Act
    validateModel(req, {}, next);

    // Assert
    assert.equal(nextCalled, true);

    assert.equal(
        req.body.model,
        "Pavilion 15"
    );
});


test("should reject the missing model name ", () => {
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
    validateModel(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model is required");
});

test("should reject an empty model name",() => {


    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            model: ""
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
    validateModel(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model is required");
});

test("should reject a whitespace-only model name", () => {

    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            model: "      "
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
    validateModel(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model cannot contain only whitespace");
});

test("should reject a non-string model name",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    // arrange
    const req = {
        body: {
            model: 1234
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
    validateModel(req,res,next);

    // Assert

    assert.equal(nextCalled,false);
    assert.equal(statusCode, 400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Invalid device model name. Model must be a string");
});

test("should trim unnecessary whitespace from model name",() => {
    let nextCalled = false;

    // arrange
    const req = {
        body: {
            model: "   HP Pavilion     "
        }
    };

    const next = () => {
        nextCalled = true;
    }

    // act
    validateModel(req,{},next);

    // Assert
    assert.equal(nextCalled,true);
    assert.equal(
        req.body.model,
        "HP Pavilion"
    );
})
