import dotenv from "dotenv";
import connectDatabase from "./config/database.js";
import app from "./app.js";
dotenv.config({
  path: "./.env",
});

const startServer = async () => {
  try {
    await connectDatabase();
    app.on("error", (error) => {
      console.log("Server error:", error);
      throw error;
    });
    app.listen(process.env.PORT || 4000, () => {
      console.log(`Server is running on port ${process.env.PORT || 4000}`);
    });
  } catch (error) {
    console.log("Failed to start server:", error);
  }
};

startServer();