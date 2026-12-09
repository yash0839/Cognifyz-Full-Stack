
const express = require("express");

const app = express();
const PORT = 3001;


app.set("view engine", "ejs");


app.use(express.urlencoded({ extended: true }));

// Temporary server-side storage
const users = [];

// Display registration form
app.get("/", (req, res) => {
    res.render("index", {
        error: "",
        oldData: {}
    });
});

// Handle registration
app.post("/register", (req, res) => {
    const { name, email, password, confirmPassword, age } = req.body;

    // Server-side validation
    if (!name || !email || !password || !confirmPassword || !age) {
        return res.status(400).render("index", {
            error: "All fields are required.",
            oldData: { name, email, age }
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).render("index", {
            error: "Please enter a valid email.",
            oldData: { name, email, age }
        });
    }

    if (password.length < 8) {
        return res.status(400).render("index", {
            error: "Password must contain at least 8 characters.",
            oldData: { name, email, age }
        });
    }

    if (!/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password) ||
        !/[^A-Za-z0-9]/.test(password)) {
        return res.status(400).render("index", {
            error: "Password must include uppercase, lowercase, number and special character.",
            oldData: { name, email, age }
        });
    }

    if (password !== confirmPassword) {
        return res.status(400).render("index", {
            error: "Passwords do not match.",
            oldData: { name, email, age }
        });
    }

    const userAge = Number(age);

    if (!Number.isInteger(userAge) || userAge < 18 || userAge > 100) {
        return res.status(400).render("index", {
            error: "Age must be between 18 and 100.",
            oldData: { name, email, age }
        });
    }

    // Prevent duplicate email registration
    const existingUser = users.find(
        user => user.email === email.trim().toLowerCase()
    );

    if (existingUser) {
        return res.status(400).render("index", {
            error: "This email is already registered.",
            oldData: { name, email, age }
        });
    }

    // Store validated user information temporarily.
    // Never store the plain-text password.
    users.push({
        id: users.length + 1,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        age: userAge
    });

    console.log("Registered Users:", users);

    res.render("result", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        age: userAge
    });
});

// Display temporary stored users (for testing)
app.get("/users", (req, res) => {
    res.json(users);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
