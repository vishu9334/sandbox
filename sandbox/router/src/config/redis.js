import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

export const redis = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
});
redis.on("error", (error) => {
    console.error("Router Redis connection error:", error.message);
});