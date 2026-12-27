const redis = require("./config/redis");

async function testRedis() {
    try {
        await redis.set("project", "Cognifyz Task 8");

        const result = await redis.get("project");

        console.log("Redis Test Result:", result);
    } catch (error) {
        console.error(error.message);
    } finally {
        await redis.quit();
    }
}

testRedis();