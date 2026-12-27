const { Worker } = require("bullmq");
const redis = require("../config/redis");

const emailWorker = new Worker(
    "email-queue",
    async (job) => {
        console.log("Processing background job...");
        console.log("Email:", job.data.email);
        console.log("Message:", job.data.message);

        // Simulate email processing
        await new Promise(resolve => setTimeout(resolve, 3000));

        console.log("Background job completed!");
    },
    {
        connection: redis
    }
);

emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed successfully`);
});

emailWorker.on("failed", (job, error) => {
    console.log(`Job failed: ${error.message}`);
});

module.exports = emailWorker;