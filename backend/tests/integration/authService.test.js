
import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

import User from "../../src/models/User.js";
import connectDB from "../../src/config/database.js";
import { loginStudent } from "../../src/services/authService.js";

import { hashPassword } from "../../src/services/passwordService.js";

import { verifyToken } from "../../src/services/tokenService.js";
// Use a separate database for testing
const TEST_DB_URI = "mongodb://127.0.0.1:27017/pcguard_test";

// Generate unique registration numbers for tests
const testRegisterNumbers = {
    notFound: `TEST-${randomUUID()}`,
    wrongPassword: `TEST-${randomUUID()}`,
    pending: `TEST-${randomUUID()}`,
    rejected: `TEST-${randomUUID()}`,
    successfulLogin: `TEST-${randomUUID()}`
};

// Connect to the test database before running tests
before(async () => {
    await connectDB(TEST_DB_URI);
    await User.init();
});


// Clean up test records and close the database connection
after(async () => {
    await User.deleteMany({
        registerNumber: {
            $in: Object.values(testRegisterNumbers)
        }
    });

    await mongoose.disconnect();
});


test("loginStudent - should reject a non-existing account", async () => {

    await assert.rejects(
        loginStudent({
            registerNumber: testRegisterNumbers.notFound,
            password: "Student@123"
        }),
        {
            message: "Invalid registration number or password",
            statusCode: 401
        }
    );

});






test("loginStudent - should reject an incorrect password", async () => {

    // Create a student with a hashed password
    const hashedPassword = await hashPassword("Correct@123");

    await User.create({
        name: "Test Student",
        registerNumber: testRegisterNumbers.wrongPassword,
        password: hashedPassword,
        role: "student",
        status: "active"
    });

    // Attempt login using an incorrect password
    await assert.rejects(
        loginStudent({
            registerNumber: testRegisterNumbers.wrongPassword,
            password: "Wrong@123"
        }),
        {
            message: "Invalid registration number or password",
            statusCode: 401
        }
    );

});



test("loginStudent - should reject a pending account", async () => {

    // Create a student with a hashed password
    const hashedPassword = await hashPassword("Student@123");

    await User.create({
        name: "Pending Student",
        registerNumber: testRegisterNumbers.pending,
        password: hashedPassword,
        role: "student",
        status: "pending"
    });

    // Attempt login using the correct password
    await assert.rejects(
        loginStudent({
            registerNumber: testRegisterNumbers.pending,
            password: "Student@123"
        }),
        {
            message: "Your account is awaiting admin approval",
            statusCode: 403
        }
    );

});


test("loginStudent - should reject a rejected account", async () => {

    // Create a student with a hashed password
    const hashedPassword = await hashPassword("Student@123");

    await User.create({
        name: "Rejected Student",
        registerNumber: testRegisterNumbers.rejected,
        password: hashedPassword,
        role: "student",
        status: "rejected"
    });

    // Attempt login using the correct password
    await assert.rejects(
        loginStudent({
            registerNumber: testRegisterNumbers.rejected,
            password: "Student@123"
        }),
        {
            message: "Your account has been rejected",
            statusCode: 403
        }
    );

});



test("loginStudent - should successfully authenticate an active student", async () => {

    // Create a student with a hashed password
    const hashedPassword = await hashPassword("Student@123");

    await User.create({
        name: "Active Student",
        registerNumber: testRegisterNumbers.successfulLogin,
        password: hashedPassword,
        role: "student",
        status: "active"
    });

    // Attempt login using the correct password
    const { user, token } = await loginStudent({
        registerNumber: testRegisterNumbers.successfulLogin,
        password: "Student@123"
    });

    // Verify the returned user
    assert.ok(user);
    assert.equal(user.name, "Active Student");
    assert.equal(user.registerNumber, testRegisterNumbers.successfulLogin);
    assert.equal(user.role, "student");
    assert.equal(user.status, "active");

    // Verify that a JWT was generated
    assert.ok(token);
    assert.equal(typeof token, "string");

    // Verify the generated JWT
    const decoded = verifyToken(token);

    assert.equal(decoded.userId, user._id.toString());
    assert.equal(decoded.role, "student");

});
