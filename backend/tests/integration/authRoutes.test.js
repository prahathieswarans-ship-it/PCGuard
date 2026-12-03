
import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import request from "supertest";

import app from "../../src/app.js";
import connectDB from "../../src/config/database.js";
import User from "../../src/models/User.js";

// Use a separate database for testing
const TEST_DB_URI = "mongodb://127.0.0.1:27017/pcguard_test";

// Generate unique registration numbers for each test
const testRegisterNumbers = {
    valid: `TEST-${randomUUID()}`,
    duplicate: `TEST-${randomUUID()}`,
    adminAttempt: `TEST-${randomUUID()}`
};

// Connect to the test database
before(async () => {
    await connectDB(TEST_DB_URI);
    await User.init();
});

// Clean up test users and close database connection
after(async () => {
    await User.deleteMany({
        registerNumber: {
            $in: Object.values(testRegisterNumbers)
        }
    });

    await mongoose.disconnect();
});

test("POST /api/auth/register - should register a student successfully", async () => {

    const response = await request(app)
        .post("/api/auth/register")
        .send({
            name: "Test Student",
            registerNumber: testRegisterNumbers.valid,
            password: "Student@123"
        });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.data.name, "Test Student");
    assert.equal(response.body.data.registerNumber, testRegisterNumbers.valid);
    assert.equal(response.body.data.role, "student");
    assert.equal(response.body.data.status, "pending");

    // Ensure password is not returned
    assert.equal(response.body.data.password, undefined);

    // Verify that the password was hashed in MongoDB
    const savedUser = await User.findOne({
        registerNumber: testRegisterNumbers.valid
    }).select("+password");

    assert.ok(savedUser);
    assert.ok(savedUser.password.startsWith("$argon2id$"));
});

test("POST /api/auth/register - should reject duplicate registration numbers", async () => {

    const userData = {
        name: "Duplicate Student",
        registerNumber: testRegisterNumbers.duplicate,
        password: "Student@123"
    };

    // First registration
    const firstResponse = await request(app)
        .post("/api/auth/register")
        .send(userData);

    assert.equal(firstResponse.status, 201);

    // Attempt duplicate registration
    const secondResponse = await request(app)
        .post("/api/auth/register")
        .send(userData);

    assert.equal(secondResponse.status, 409);
    assert.equal(secondResponse.body.success, false);
    assert.equal(
        secondResponse.body.message,
        "Registration number is already registered"
    );
});

test("POST /api/auth/register - should not allow students to assign admin role", async () => {

    const response = await request(app)
        .post("/api/auth/register")
        .send({
            name: "Admin Attempt Student",
            registerNumber: testRegisterNumbers.adminAttempt,
            password: "Student@123",
            role: "admin",
            status: "active"
        });

    assert.equal(response.status, 201);
    assert.equal(response.body.data.role, "student");
    assert.equal(response.body.data.status, "pending");

    // Verify the actual database record
    const savedUser = await User.findOne({
        registerNumber: testRegisterNumbers.adminAttempt
    });

    assert.equal(savedUser.role, "student");
    assert.equal(savedUser.status, "pending");
});
