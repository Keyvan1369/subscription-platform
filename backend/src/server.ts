
import app from "./app.js";
import { prisma } from "./config/database.js";

const PORT = process.env.PORT || 5005;

async function startServer() {
  try {
    await prisma.$connect();

    console.log("Database connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to database:", error);
    process.exit(1);
  }
}

startServer();
