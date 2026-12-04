import test from "node:test";
import assert from "node:assert/strict";

import { validateModelNumber } from "../../../../src/middleware/deviceValidation/validateModelNumber.js";

test("Should accept a valid model number",() => {
    // arrange
    const req = {
        body : {
            modelNumber:"HP-15"
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };
    validateModelNumber(req,{},next);

    assert.equal(nextCalled,true);

    assert.equal(
        req.body.modelNumber,
        "HP-15"
    );
});

test("Should reject a missing model number",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    const req = {
        body: {
            modelNumber: undefined
        }
    };

    const next = () => {
        nextCalled = true;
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

    validateModelNumber(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(statusCode,400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model number is required");


});

test("Should reject a null model number",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    const req = {
        body: {
            modelNumber: null
        }
    };

    const next = () => {
        nextCalled = true;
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

    validateModelNumber(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(statusCode,400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model number is required");


});

test("Should reject an empty model number",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    const req = {
        body: {
            modelNumber: ""
        }
    };

    const next = () => {
        nextCalled = true;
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

    validateModelNumber(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(statusCode,400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model number is required");


});
test("Should reject a whitespace-only model number",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    const req = {
        body: {
            modelNumber: "   "
        }
    };

    const next = () => {
        nextCalled = true;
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

    validateModelNumber(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(statusCode,400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Device model number cannot contain only whitespace");


});

test("Should reject a non-string model number",() => {
    let nextCalled = false;
    let statusCode;
    let responseBody;

    const req = {
        body: {
            modelNumber: 1234
        }
    };

    const next = () => {
        nextCalled = true;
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

    validateModelNumber(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(statusCode,400);
    assert.equal(responseBody.success, false);
    assert.equal(responseBody.message, "Invalid device model number. Model number must be a string");

});

test("Should trim unnecessary whitespace from model number",() => {
    let nextCalled = false;


    const req = {
        body: {
            modelNumber: "   HP-15   "
        }
    };

    const next = () => {
        nextCalled = true;
    };


    validateModelNumber(req,{},next);

    assert.equal(nextCalled,true);
    assert.equal(req.body.modelNumber,"HP-15")

});
