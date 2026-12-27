import { MONGO_URI } from "./config.js"
import mongoose from "mongoose"

export async function connectDB(){
    try {
        await mongoose.connect(MONGO_URI)
        console.log("Database connected successfully.")
    } catch (error) {
        console.log("Error occur while connecting database.",error)
    }
}