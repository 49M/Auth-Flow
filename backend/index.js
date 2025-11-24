import express from "express";
import routes from "./routes.js";
// TODO: complete me (loading the necessary packages)
import cors from 'cors';
import dotenv from 'dotenv'

dotenv.config()

const app = express();

// TODO: complete me (CORS)
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use('', routes);

export default app;