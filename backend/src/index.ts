import express from "express";
import cors from "cors";
import QuizRoutes from "./routes/quizRoutes.ts";
import helmet from "helmet";
import { prisma } from "./db/prisma.ts";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "3mb" }));
app.use(cors());
app.use(helmet());

app.use(QuizRoutes);

async function start() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to database", error);
    process.exit(1);
  }
}

start();
