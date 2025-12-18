import express from "express";
import notesRoutes from "./router/notesRoutes.js";
//const express = require("express") {commonjs}
import dotenv from "dotenv"
import { connectDB } from "./config/db.js";
// import rateLimiter from "./middleware/ratelimiter.js";

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4001;


app.use(express.json())
// app.use(rateLimiter())

app.use("/api/notes",notesRoutes)

connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log(`server started at ${PORT}`)
})
})
