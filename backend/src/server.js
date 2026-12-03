import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/database.js";

const PORT = 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`PCGuard server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Unable to start PCGuard server:", error.message);
        process.exit(1);
    }
};

startServer();
