import express from 'express';
import {ok} from "./response.ts";
import {devRouter} from "./routes/dev.route.ts";
import {errorHandler} from "./middlewares/error-handler.ts";
import {notFound} from "./middlewares/not-found.ts";

const app = express()
app.disable('x-powered-by')
app.use(express.json())

app.get('/health',(_req,res)=>{
    res.type('text/plain').send('ok')
})

app.get('/api/ping',(_req,res)=>{
    res.json(ok({now:new Date().toISOString()}))
})

if (process.env.NODE_ENV != "production") {
    app.use("/api", devRouter)
}
app.use(notFound)
app.use(errorHandler)

const port = Number(process.env.PORT) || 8081
app.listen(port,()=>{
    console.log("http://127.0.0.1:"+port)
})
