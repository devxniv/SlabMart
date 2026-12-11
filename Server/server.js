import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 8000;
const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`App is running on PORT http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("error:", error);
  }
};

startServer();
