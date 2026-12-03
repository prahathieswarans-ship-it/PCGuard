
import mongoose from "mongoose";

const MONGODB_URI = "mongodb://127.0.0.1:27017/pcguard";

const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);

        console.log("PCGuard MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }
};

export default connectDB;
