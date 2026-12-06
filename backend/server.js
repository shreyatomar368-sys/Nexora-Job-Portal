
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

// Database connection
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./route/authRoutes");
const jobRoutes = require("./route/jobRoutes");
const applicationRoutes = require("./route/applicationRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded resumes
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Nexora Job Portal Backend is running!");
});

// Start server after MongoDB connects
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        console.log("Connecting to MongoDB Atlas...");

        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
