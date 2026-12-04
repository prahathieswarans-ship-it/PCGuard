import test from "node:test";
import assert from "node:assert/strict";

import { validateCategory } from "../../../../src/middleware/validation/device/validateCategory.js";

import { DEVICE_CATEGORIES } from "../../../../src/constants/deviceCategories.js";

test("Should accept a valid device category",() => {

    // arrange
    const req = {
        body: {
            category: "Laptop"
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    // act
    validateCategory(req,{},next);

    // assert
    assert.equal(nextCalled,true);

});

test("Test missing category",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;


    const req = {
        body: {
            category: undefined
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
    };

    validateCategory(req,res,next);

    assert.equal(nextCalled,false);

    assert.equal(statusCode, 400);

    assert.equal(responseBody.message,"Device category is required");

})

test("Test an empty category",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;


    const req = {
        body: {
            category: ""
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
    };

    validateCategory(req,res,next);

    assert.equal(nextCalled,false);

    assert.equal(statusCode, 400);

    assert.equal(responseBody.message,"Device category is required");

})

test("Test a whitespace-only category",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;


    const req = {
        body: {
            category: "   "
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
    };

    validateCategory(req,res,next);

    assert.equal(nextCalled,false);

    assert.equal(statusCode, 400);

    assert.equal(responseBody.message,"Device category cannot contain only whitespace");

})

test("Test an invalid data type",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;


    const req = {
        body: {
            category: 123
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
    };

    validateCategory(req,res,next);

    assert.equal(nextCalled,false);

    assert.equal(statusCode, 400);

    assert.equal(responseBody.message,"Invalid device category. Category must be a string");

})

test("Test an invalid predefined category",() => {

    let nextCalled = false;
    let statusCode;
    let responseBody;


    const req = {
        body: {
            category: "Television"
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
    };

    validateCategory(req,res,next);

    assert.equal(nextCalled,false);

    assert.equal(statusCode, 400);

    assert.equal(responseBody.message,"Invalid device category");

})

test("Test all six valid categories",() => {
    DEVICE_CATEGORIES.forEach((category) => {
        const req = {
            body:{
                category:category
            }
        }
            let nextCalled = false;

        const next = () => {
            nextCalled = true;
        };

        // act
        validateCategory(req,{},next);
        // assert
        assert.equal(nextCalled, true, `Failed for category: ${category}`);

    });
});
