const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

const studentRoutes = require("./routes/studentRoutes");

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student API is running"
  });
});

// Student routes
app.use("/api/students", studentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
    requestedUrl: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
