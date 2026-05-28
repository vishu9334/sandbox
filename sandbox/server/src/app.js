import express from 'express'
import morgan from 'morgan'
import {v7 as uuid} from 'uuid'
import {createPod, deletePod} from './kubernetes/pod.js'
import {createService, deleteService} from './kubernetes/service.js'
import {redis, subscriber} from './config/redis.js'
const app = express()
app.use(morgan('dev'));

app.get('/',(req, res)=>{
    res.send("Hello world");
})

app.get("/_status/healthz",(req, res)=>{
    res.status(200).json({status:"ok"});
})
app.get("/_status/readyz",(req, res)=>{
    res.status(200).json({status:"ok"});
})

app.post("/api/sandbox/start", async(req, res)=>{
    const sandboxId = uuid();
    await createPod(sandboxId)
    await createService(sandboxId);
    try {
        await redis.set(`sandbox:${sandboxId}`, "active", "EX", 60 * 5);
    } catch (error) {
        console.error("Unable to set Redis TTL for sandbox:", error.message);
    }
    res.status(201).json({
        message:"Sandbox environment created successfuly",
        sandboxId,
        preview:`${sandboxId}.preview.localhost`
    })
})
subscriber.on("message", async (channel, key) => {
    const sandboxId = key.split(":")[ 1 ];

    await deletePod(sandboxId);
    await deleteService(sandboxId);
})
export default app;
