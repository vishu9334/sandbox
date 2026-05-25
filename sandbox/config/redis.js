import Redis from 'ioredis';
export const redis = new Redis(process.env.REDIS_URL ||"redis://localhost:6379");
export const subscriber = new Redis(process.env.REDIS_URL ||"redis://localhost:6379");

redis.once("ready",()=>{
    console.log("Connected to redis");
})
subscriber.once("ready",()=>{
    console.log("Subscriber connected to redis")
})
await subscriber.config("SET", "notify-keyspace-event", "Ex");
subscriber.subscriber("__keyevent@0__:expired")

