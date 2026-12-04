import { authorizeRole } from "../../../../src/middleware/authentication/authorizeRole.js";
import test from "node:test";

import assert from "node:assert/strict";
import { stat } from "node:fs";




test("should allow admin access.", () => {
    const req = {
        user: {
            userId: "123",
            role: "admin"
        }
    };

    const res = {
        status(statusCode) {
            res.statusCode = statusCode;
            return res;
        },

        json(data) {
            res.data = data;
            return data;
        }
    };

    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    const middleware = authorizeRole("admin");
    middleware(req,res,next);

    assert.equal(nextCalled,true);
    assert.equal(res.statusCode,undefined);

});


test("should deny student access to admin resources", () => {
    const req = {
        user: {
            userId: "456",
            role: "student"
        }
    };

    const res = {
        status(statusCode) {
            res.statusCode = statusCode;
            return res;
        },

        json(data) {
            res.data = data;
            return data;
        }
    };
    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    const middleware = authorizeRole("admin");
    middleware(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(res.statusCode,403);
    assert.equal(res.data.success,false);
    assert.equal(res.data.message,"You do not have permission to access this resource");
});


test("should allow student access to student resources", () => {
    const req = {
        user: {
            userId: "456",
            role: "student"
        }
    };

    const res = {
        status(statusCode) {
            res.statusCode = statusCode;
            return res;
        },

        json(data) {
            res.data = data;
            return data;
        }
    };
    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    const middleware = authorizeRole("student");
    middleware(req,res,next);

    assert.equal(nextCalled,true);
    assert.equal(res.statusCode,undefined);
    
});

test("should reject unauthenticated requests", () => {
    const req = {
        
    };

    const res = {
        status(statusCode) {
            res.statusCode = statusCode;
            return res;
        },

        json(data) {
            res.data = data;
            return data;
        }
    };
    let nextCalled = false;

    const next = () => {
        nextCalled = true;
    };

    const middleware = authorizeRole("admin");
    middleware(req,res,next);

    assert.equal(nextCalled,false);
    assert.equal(res.statusCode,401);
    assert.equal(res.data.success,false);
    assert.equal(res.data.message,"Authentication is required");

});


