import { PORT } from "./config/config.js";
import app from "./app/app.js";
import { connectDB } from "./config/db.js";

await connectDB()

app.listen(PORT,()=>{
    console.log("Server is running on port",PORT)
})
