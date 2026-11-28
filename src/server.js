import { app } from "./app.js";
import { connectMongo } from "./config/db.js";
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on http://127.0.0.1:${port}`);
    connectMongo();
});