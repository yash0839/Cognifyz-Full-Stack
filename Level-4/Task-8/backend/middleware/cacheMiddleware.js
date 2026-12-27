const redis = require("../config/redis");

const cacheMiddleware = (duration = 60) => {
    return async (req, res, next) => {
        try {
            const cacheKey = `cache:${req.originalUrl}`;

            const cachedData = await redis.get(cacheKey);

            if (cachedData) {
                console.log("Cache HIT:", cacheKey);

                return res.status(200).json(JSON.parse(cachedData));
            }

            console.log("Cache MISS:", cacheKey);

            const originalJson = res.json.bind(res);

            res.json = (data) => {
                redis.set(
                    cacheKey,
                    JSON.stringify(data),
                    "EX",
                    duration
                ).catch(console.error);

                return originalJson(data);
            };

            next();
        } catch (error) {
            console.error("Cache error:", error.message);
            next();
        }
    };
};

module.exports = cacheMiddleware;