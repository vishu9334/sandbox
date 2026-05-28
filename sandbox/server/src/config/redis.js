import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

export const redis = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
});
export const subscriber = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
});

redis.once("ready", () => {
    console.log("Connected to Redis");
})
redis.on("error", (error) => {
    console.error("Redis connection error:", error.message);
});

subscriber.once("ready", () => {
    console.log("Subscriber connected to Redis");
    subscriber
        .config("SET", "notify-keyspace-events", "Ex")
        .then(() => subscriber.subscribe("__keyevent@0__:expired"))
        .catch((error) => {
            console.error("Redis subscriber setup failed:", error.message);
        });
})
subscriber.on("error", (error) => {
    console.error("Redis subscriber error:", error.message);
});