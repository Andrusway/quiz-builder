import { Router } from "express";
import {
  getQuizzes,
  getQuizById,
  createQuiz,
  deleteQuiz,
} from "../controllers/quizController.ts";

const router = Router();

router.post("/quizzes", createQuiz);
router.get("/quizzes", getQuizzes);
router.get("/quizzes/:id", getQuizById);
router.delete("/quizzes/:id", deleteQuiz);

export default router;
