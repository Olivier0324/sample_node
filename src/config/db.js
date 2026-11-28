import mongoose from  "mongoose";
import dotenv from "dotenv";
dotenv.config();
export const connectMongo = async () => {
    try {

        const conn = await mongoose.connect(process.env.MONGO_URI);
    if (conn) {
        console.log("MongoDB connected");
    }
        
    } catch (error) {
console.log(error.message);

        
    }
}