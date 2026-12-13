import "dotenv/config";
import app from "./app.js";
import { connectDb } from "./config/db.js";

const PORT = process.env.PORT || 8000;
const startServer = async () => {
  try {
    //Without await, connectDb() still starts, but startServer doesn't wait for it. The next line runs immediately.
    await connectDb();
    app.listen(PORT, () => {
      console.log(`App is running on PORT http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server error", error.message);
    throw error;
  }
};

startServer();
