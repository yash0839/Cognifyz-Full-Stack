const express = require("express");
const router = express.Router();

const emailQueue = require("../jobs/emailQueue");

router.post("/send-email", async (req, res) => {
    try {
        const { email, message } = req.body;

        if (!email || !message) {
            return res.status(400).json({
                success: false,
                message: "Email and message are required"
            });
        }

        const job = await emailQueue.add("welcome-email", {
            email,
            message
        });

        res.status(202).json({
            success: true,
            message: "Background job added successfully",
            jobId: job.id
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;