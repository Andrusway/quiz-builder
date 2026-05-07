import { Request, Response } from "express";
import { prisma } from "../db/prisma";

export const getQuizzes = async (req: Request, res: Response) => {
  try {
    const quizess = await prisma.quiz.findMany({
      include: {
        _count: { select: { questions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const formattedQuizzes = quizess.map((q) => ({
      id: q.id,
      title: q.title,
      questionCount: q._count.questions,
      createdAt: q.createdAt,
    }));
    res.json(formattedQuizzes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch quizzes" });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const quiz = await prisma.quiz.findUnique({
      where: { id: String(id) },
      include: { questions: true },
    });

    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found" });
    }

    const formattedQuiz = {
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt,
      questions: quiz.questions.map((q) => ({
        id: q.id,
        text: q.text,
        type: q.type,
        options: JSON.parse(q.options) as string[],
      })),
    };

    res.json(formattedQuiz);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch quiz details" });
  }
};

export const createQuiz = async (req: Request, res: Response) => {
  try {
    const { title, questions } = req.body;
    if (!title || !questions || !Array.isArray(questions)) {
      return res
        .status(400)
        .json({ error: "Title and questions array are required" });
    }

    const newQuiz = await prisma.quiz.create({
      data: {
        title,
        questions: {
          create: questions.map((q: any) => ({
            text: q.text,
            type: q.type,
            options: JSON.stringify(q.options || []),
          })),
        },
      },
      include: {
        questions: true,
      },
    });

    res.status(201).json(newQuiz);
  } catch (error) {
    res.status(500).json({ error: "Failed to create quiz" });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const quiz = await prisma.quiz.findUnique({ where: { id: String(id) } });

    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found" });
    }

    await prisma.quiz.delete({
      where: { id: String(id) },
    });

    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete quiz" });
  }
};
