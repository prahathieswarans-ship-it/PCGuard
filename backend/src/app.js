
import express from "express";
import deviceRoutes from "./routes/deviceRoutes.js";
import authRoutes from "./routes/authRoutes.js";


const app = express();

// Global middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => { 
    res.send("PCGuard Backend is running!");
});

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "PCGuard API is healthy"
    });
});

// Auth Routes
app.use("/api/auth", authRoutes);
// Device routes
app.use("/api/devices", deviceRoutes);



export default app;
