import express from 'express';
import {AuthRouter} from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"

const app = express();

app.use(express.json());
app.use(cookieParser());


// Routes
app.use("/api/auth", AuthRouter)

export default app;