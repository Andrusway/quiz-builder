"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchQuizById } from "@/services/quizService";

export default function PlayQuiz() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const {
    data: quiz,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["quiz", id],
    queryFn: () => fetchQuizById(id),
    enabled: !!id,
  });

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    alert("Quiz submitted! Check console for your answers.");
    router.push("/");
  };

  if (isLoading)
    return <div className="p-10 text-center font-medium">Loading quiz...</div>;
  if (isError || !quiz)
    return <div className="p-10 text-center text-red-500">Quiz not found</div>;

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-4xl font-bold text-gray-800">{quiz.title}</h1>
        <p className="text-gray-500 mt-2">
          Total questions: {quiz.questionCount}
        </p>
      </div>

      <div className="space-y-8">
        {quiz.questions?.map((q, index) => (
          <div
            key={q.id}
            className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white"
          >
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {index + 1}. {q.text}
            </h3>

            <div className="mt-4">
              {q.type === "input" && (
                <input
                  type="text"
                  placeholder="Type your answer here..."
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={answers[q.id!] || ""}
                  onChange={(e) => handleAnswer(q.id!, e.target.value)}
                />
              )}

              {q.type === "boolean" && (
                <div className="flex gap-4">
                  {["True", "False"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(q.id!, opt)}
                      className={`flex-1 py-3 rounded-xl font-medium border transition-colors ${
                        answers[q.id!] === opt
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.type === "select" && (
                <select
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  value={answers[q.id!] || ""}
                  onChange={(e) => handleAnswer(q.id!, e.target.value)}
                >
                  <option value="" disabled>
                    Select an answer...
                  </option>
                  {q.options.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-sm"
        >
          Submit Quiz
        </button>
      </div>
    </main>
  );
}
