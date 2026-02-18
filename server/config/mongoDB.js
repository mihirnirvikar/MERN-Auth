import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();  // loading the .env file


// Used to connect to MongoDB
async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URL)  // url from .env
    .then(() => {
        console.log("Connected to MongoDB");   // on success
    })
    .catch((err) => {
        console.log(err);  // on failure
    })
}

export default connectDB;  // exporting the function connectDb();
