
const express = require("express");
const router = express.Router();

const { rateLimit } = require("express-rate-limit");

const { getCountry } = require("../controllers/countryController");

// Rate limiter: 20 requests per 15 minutes
const countryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again after 15 minutes."
  }
});

router.get("/:name", countryLimiter, getCountry);

module.exports = router;
