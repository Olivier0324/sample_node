import express from "express";
import userRoutes from "./routes/users.route.js";
export const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
    res.send({
        message: "Server is running"
    });
});
app.use('/api/v1/users', userRoutes);