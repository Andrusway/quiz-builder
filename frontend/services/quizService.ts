import api from "./api";

export interface Question {
  id?: string;
  text: string;
  type: "input" | "boolean" | "select";
  options: string[];
}

export interface Quiz {
  id: string;
  title: string;
  questionCount: number;
  questions?: Question[];
  createdAt: string;
}

export interface CreateQuizRequest {
  title: string;
  questions: Omit<Question, "id">[];
}

export async function fetchQuizzes(): Promise<Quiz[]> {
  const { data } = await api.get<Quiz[]>("/quizzes");
  return data;
}

export async function fetchQuizById(id: string): Promise<Quiz> {
  const { data } = await api.get<Quiz>(`/quizzes/${id}`);
  return data;
}

export async function createQuiz(payload: CreateQuizRequest): Promise<Quiz> {
  const { data } = await api.post<Quiz>("/quizzes", payload);
  return data;
}

export async function deleteQuiz(id: string): Promise<void> {
  await api.delete(`/quizzes/${id}`);
}
