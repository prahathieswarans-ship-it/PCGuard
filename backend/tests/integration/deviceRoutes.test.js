import "dotenv/config";
import { before, after } from "node:test";
import mongoose from "mongoose";
import connectDB from "../../src/config/database.js";
import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import { generateToken } from "../../src/services/tokenService.js";

import app from "../../src/app.js";

let studentToken;
let adminToken;

// Connect to the test database before running integration tests
before(async () => {
    await connectDB("mongodb://127.0.0.1:27017/pcguard_test");

    const student = {
        _id: new mongoose.Types.ObjectId(),
        role: "student"
    };

    studentToken = generateToken(student);

    const admin = {
        _id: new mongoose.Types.ObjectId(),
        role: "admin"
    };

    adminToken = generateToken(admin);
});

// Disconnect after all integration tests finish
after(async () => {
    await mongoose.disconnect();
});

test("POST /api/devices - should reject unauthenticated requests", async () => {

    const response = await request(app)
        .post("/api/devices")
        .send({
            deviceName: "HP Pavilion Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: "SN123456789"
        });

    assert.equal(response.status, 401);

    assert.equal(response.body.success, false);

    assert.equal(
        response.body.message,
        "Authentication token is required"
    );
});

test("POST /api/devices - should reject admin requests", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: "SN123456789"
        });

    assert.equal(response.status, 403);

    assert.equal(response.body.success, false);

    assert.equal(
        response.body.message,
        "You do not have permission to access this resource"
    );
});

test("POST /api/devices - should accept valid device information", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            brand: "HP",
            model: "Pavilion 15",
            category: "Laptop",
            modelNumber: "15-eg",
            serialNumber: "SN123456789"
        });

    assert.equal(response.status, 201);

    assert.equal(response.body.success, true);

    assert.equal(
        response.body.message,
        "Device registration submitted successfully. Waiting for admin approval."
    );
    
    assert.equal(response.body.data.status, "pending");

    assert.equal(
        response.body.data.model,
        "Pavilion 15"
    );
    assert.equal(
        response.body.data.category,
         "Laptop"
    );

});


test("POST /api/devices - should assign pending status even if student submits approved status", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: "SN123456789",
            status: "approved"
        });

    assert.equal(response.status, 201);
    assert.equal(response.body.data.status, "pending");

});


test("POST /api/devices - should reject a missing device name", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            brand: "HP",
            model: "Pavilion 15"
        });

    assert.equal(response.status, 400);

    assert.equal(response.body.success, false);

    assert.equal(
        response.body.message,
        "Device name is required"
    );

});

test("POST /api/devices - should reject a missing device brand", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            model: "Pavilion 15",
            category: "Laptop"
        })

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device brand is required");

})

test("POST /api/devices - should reject a missing device model", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            brand: "HP",
            category: "Laptop"
        })

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device model is required");
});


test("POST /api/devices - should reject an empty device name", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "",
            brand: "HP",
            model: "Pavilion 15"
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device name is required");
});

test("POST /api/devices - should reject a whitespace-only device name", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "        ",
            brand: "HP",
            model: "Pavilion 15"
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device name is required");
});


test("POST /api/devices - should reject an empty device brand", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category: "Laptop",
            brand: "",
            model: "Pavilion 15"
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device brand is required");
});

test("POST /api/devices - should reject a whitespace-only device brand", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category: "Laptop",

            brand: "          ",
            model: "Pavilion 15"
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device brand is required");
});


test("POST /api/devices - should reject a non-string device name", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: 1234,
            brand: "HP",
            model: "Pavilion 15"
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device name is required");
});

test("POST /api/devices - should reject a non-string device brand", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category:"Laptop",
            brand: 1234,
            model: "Pavilion 15"
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device brand is required");
});


test("POST /api/devices - should reject an empty device model", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category:"Laptop",
            brand: "HP",
            model: ""
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device model is required");
});


test("POST /api/devices - should reject a whitespace-only device model", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`) 
        .send({
            deviceName: "HP Pavilion Laptop",
            category:"Laptop",
            brand: "HP",
            model: "        "
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Device model cannot contain only whitespace");
});


test("POST /api/devices - should reject a non-string device model", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Pavilion Laptop",
            category: "Laptop",
            brand: "HP",
            model: 1234
        });

        assert.equal(response.status,400);

        assert.equal(response.body.success,false);

        assert.equal(response.body.message,"Invalid device model name. Model must be a string");
});



test("POST /api/devices - should trim unnecessary whitespace from device information", async () => {
    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "   HP Pavilion Laptop   ",
            category: "Laptop",
            brand: "   HP   ",
            model: "   Pavilion 15   ",
            modelNumber: "   15-eg   ",
            serialNumber: "   SN123456789   "
        });

    assert.equal(response.status, 201);

    assert.equal(response.body.success, true);

    assert.equal(response.body.data.deviceName, "HP Pavilion Laptop");

    assert.equal(response.body.data.brand, "HP");

    assert.equal(response.body.data.model, "Pavilion 15");

    assert.equal(response.body.data.modelNumber, "15-eg");

    assert.equal(response.body.data.serialNumber, "SN123456789");
});


test("POST /api/devices - should reject a missing serial number", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg"
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, "Device serial number is required");

});

test("POST /api/devices - should reject a null serial number", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: null
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number is required"
    );
});

test("POST /api/devices - should reject an empty serial number", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: ""
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
        assert.equal(
        response.body.message,
        "Device serial number is required"
    );


});

test("POST /api/devices - should reject a whitespace-only serial number", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: "     "
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        "Device serial number cannot contain only whitespace"
    );
});
test("POST /api/devices - should reject a non-string serial number", async () => {

    const response = await request(app)
        .post("/api/devices")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
            deviceName: "HP Laptop",
            category: "Laptop",
            brand: "HP",
            model: "Pavilion 15",
            modelNumber: "15-eg",
            serialNumber: 123456789
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
        assert.equal(response.body.success, false);
        assert.equal(
        response.body.message,
        "Invalid device serial number. Serial number must be a string"
    );
});