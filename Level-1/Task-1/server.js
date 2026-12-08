
const express = require("express");

const app = express();
const PORT = 3000;

// EJS configuration
app.set("view engine", "ejs");

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
    res.render("index", { error: "" });
});

// Handle form submission
app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.render("index", {
            error: "Please fill in all fields."
        });
    }

    res.render("result", {
        name: name,
        email: email
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
