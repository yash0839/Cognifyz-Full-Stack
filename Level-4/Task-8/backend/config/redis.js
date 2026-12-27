const Redis = require("ioredis");
require("dotenv").config();

const redis = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: null,
    retryStrategy(times) {
        return Math.min(times * 1000, 5000);
    }
});

redis.on("connect", () => {
    console.log("Redis connected successfully!");
});

redis.on("ready", () => {
    console.log("Redis is ready to use!");
});

redis.on("error", (error) => {
    console.error("Redis error:", error.message);
});

module.exports = redis;