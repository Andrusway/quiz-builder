"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createQuiz } from "@/services/quizService";
import { useRouter } from "next/navigation";

export default function CreateQuiz() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      title: "",
      questions: [{ text: "", type: "input", options: [""] }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const mutation = useMutation({
    mutationFn: createQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      router.push("/");
    },
    onError: () => {
      alert("Failed to create quiz");
    },
  });

  const onSubmit = (data: any) => {
    mutation.mutate(data);
  };

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create New Quiz</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Quiz Title</label>
          <input
            {...register("title")}
            placeholder="Enter quiz title"
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Questions</h2>
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="p-4 border rounded-xl bg-gray-50 space-y-3"
            >
              <div className="flex justify-between">
                <span className="font-medium text-blue-600">
                  Question #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>

              <input
                {...register(`questions.${index}.text` as const)}
                placeholder="Question text"
                className="w-full p-2 border rounded-md"
                required
              />

              <select
                {...register(`questions.${index}.type` as const)}
                className="w-full p-2 border rounded-md"
              >
                <option value="input">Text Input</option>
                <option value="boolean">True/False</option>
                <option value="select">Multiple Choice</option>
              </select>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => append({ text: "", type: "input", options: [""] })}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition"
        >
          + Add Question
        </button>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:opacity-50"
        >
          {mutation.isPending ? "Saving..." : "Save Quiz"}
        </button>
      </form>
    </main>
  );
}
