require("dotenv").config();

const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger");
const cacheMiddleware = require("./middleware/cacheMiddleware");
const jobRoutes = require("./routes/jobRoutes");
require("./jobs/emailWorker");

const app = express();

// Built-in middleware
app.use(cors());
app.use(express.json());

// Custom middleware
app.use(logger);

app.use("/api/jobs", jobRoutes);

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Cognifyz Task 8 Server is running!"
    });
});

app.get("/api/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Custom middleware is working!"
    });
});

app.get("/api/products", cacheMiddleware(60), (req, res) => {
    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Keyboard", price: 1500 }
    ];

    res.json({
        success: true,
        message: "Products fetched successfully",
        data: products
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});