"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchQuizzes, deleteQuiz } from "@/services/quizService";
import Link from "next/link";

interface Quiz {
  id: string;
  title: string;
  questionCount: number;
  createdAt: string;
}

export default function Home() {
  const queryClient = useQueryClient();

  const { data: quizzes, isLoading } = useQuery({
    queryKey: ["quizzes"],
    queryFn: fetchQuizzes,
    staleTime: 1000 * 60 * 5,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
    },
    onError: () => {
      alert("Failed to delete quiz");
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this quiz?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">My Quizzes</h1>
        <Link
          href="/create"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
        >
          + Create Quiz
        </Link>
      </div>

      {!quizzes || quizzes.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl">
          <p className="text-gray-500">
            You dont have any quizzes yet. Create your first one!
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="border border-gray-200 p-5 rounded-2xl shadow-sm flex justify-between items-center bg-white"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {quiz.title}
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Questions: {quiz.questionCount}
                </p>
              </div>

              <div className="flex gap-3">
                {/* Кнопка перегляду / проходження */}
                <Link
                  href={`/quizzes/${quiz.id}`}
                  className="bg-gray-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
                >
                  View / Play
                </Link>

                {/* Кнопка видалення */}
                <button
                  onClick={() => handleDelete(quiz.id)}
                  disabled={deleteMutation.isPending}
                  className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition-colors disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
