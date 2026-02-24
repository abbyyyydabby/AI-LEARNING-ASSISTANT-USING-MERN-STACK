import React, { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import quizService from "../../services/quizService";
import aiService from "../../services/aiService";
import Spinner from "../common/Spinner";
import QuizCard from "./QuizCard";
import EmptyState from "../common/EmptyState";

const QuizManager = ({ documentId }) => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [generateOpen, setGenerateOpen] = useState(false);
  const [numQuestions, setNumQuestions] = useState(5);

  const fetchQuizzes = async () => {
    setLoading(true);
    try {
      const res = await quizService.getQuizzesForDocument(documentId);
      setQuizzes(res?.data || []);
    } catch (err) {
      toast.error("Failed to fetch quizzes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (documentId) fetchQuizzes();
  }, [documentId]);

  const handleGenerate = async () => {
    if (!numQuestions || numQuestions <= 0) {
      toast.error("Enter valid number of questions");
      return;
    }

    setGenerating(true);
    try {
      await aiService.generateQuiz(documentId, { numQuestions });
      toast.success("Quiz generated successfully!");
      setGenerateOpen(false);
      fetchQuizzes();
    } catch (err) {
      toast.error("Failed to generate quiz.");
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (quiz) => {
    try {
      await quizService.deleteQuiz(quiz._id);
      toast.success("Quiz deleted");
      fetchQuizzes();
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading)
    return (
      <div className="py-20 flex justify-center">
        <Spinner />
      </div>
    );

  return (
    <>
      <div className="bg-white rounded-2xl border p-8 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-semibold">Your Quizzes</h2>
            <p className="text-sm text-slate-500">
              {quizzes.length} quiz available
            </p>
          </div>

          <button
            onClick={() => setGenerateOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700"
          >
            <Plus size={16} />
            Generate Quiz
          </button>
        </div>

        {quizzes.length === 0 ? (
          <EmptyState
            title="No Quizzes Yet"
            description="Generate your first AI-powered quiz from this document."
            buttonText="Generate Quiz"
            onActionClick={() => setGenerateOpen(true)}
          />
        ) : (
          <div className="flex flex-wrap gap-6">
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz._id}
                quiz={quiz}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {generateOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl w-[420px] p-8 shadow-xl relative">
            <button
              onClick={() => setGenerateOpen(false)}
              className="absolute right-5 top-5 text-slate-400"
            >
              <X size={18} />
            </button>

            <h2 className="text-lg font-semibold mb-4">
              Generate New Quiz
            </h2>

            <label className="text-sm text-slate-600">
              Number of Questions
            </label>

            <input
              type="number"
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              className="w-full mt-2 mb-6 px-4 py-2 border rounded-xl"
            />

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setGenerateOpen(false)}
                className="px-4 py-2 bg-slate-100 rounded-xl"
              >
                Cancel
              </button>

              <button
                disabled={generating}
                onClick={handleGenerate}
                className="px-5 py-2 bg-emerald-600 text-white rounded-xl"
              >
                {generating ? "Generating..." : "Generate"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuizManager;