import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import quizService from "../../services/quizService";
import PageHeader from "../../components/common/PageHeader";
import Spinner from "../../components/common/Spinner";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  Target,
  BookOpen,
} from "lucide-react";

const QuizResultPage = () => {
  const { quizId } = useParams();

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await quizService.getQuizResults(quizId);

        // 🔥 Handle axios style response safely
        const payload = response?.data?.data || response?.data || response;

        setResults(payload);
      } catch (error) {
        toast.error("Failed to fetch quiz results.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (quizId) {
      fetchResults();
    }
  }, [quizId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (!results || !results.quiz || !results.results) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-slate-600 text-lg">Quiz results not found.</p>
      </div>
    );
  }

  const quiz = results.quiz;
  const detailedResults = results.results;

  const score = quiz?.score ?? 0;
  const totalQuestions = detailedResults?.length ?? 0;
  const correctAnswers =
    detailedResults?.filter((r) => r.isCorrect)?.length ?? 0;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const documentId =
    quiz?.document?._id || quiz?.document || "";

  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-amber-500";
    return "text-rose-500";
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return "Outstanding!";
    if (score >= 80) return "Great job!";
    if (score >= 70) return "Good work!";
    if (score >= 60) return "Not bad!";
    return "Keep practicing!";
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Link
        to={documentId ? `/documents/${documentId}` : "#"}
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft size={16} />
        Back to Document
      </Link>

      <PageHeader title={`${quiz?.title || "Quiz"} - Quiz Results`} />

      {/* SCORE CARD */}
      <div className="bg-white border rounded-2xl shadow-sm p-10 mb-10 text-center">
        <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-xl bg-emerald-100 mb-6">
          <Trophy className="text-emerald-600" size={28} />
        </div>

        <p className="text-sm text-slate-500 uppercase tracking-wide">
          Your Score
        </p>

        <h2 className={`text-5xl font-bold mt-3 ${getScoreColor(score)}`}>
          {score}%
        </h2>

        <p className="mt-4 text-slate-600 text-lg">
          {getScoreMessage(score)}
        </p>

        <div className="flex justify-center gap-4 mt-8">
          <div className="px-4 py-2 bg-slate-100 rounded-xl text-sm flex items-center gap-2">
            <Target size={16} />
            {totalQuestions} Total
          </div>

          <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm flex items-center gap-2">
            <CheckCircle2 size={16} />
            {correctAnswers} Correct
          </div>

          <div className="px-4 py-2 bg-rose-50 text-rose-700 rounded-xl text-sm flex items-center gap-2">
            <XCircle size={16} />
            {incorrectAnswers} Incorrect
          </div>
        </div>
      </div>

      {/* DETAILED REVIEW */}
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <BookOpen size={20} />
        Detailed Review
      </h3>

      <div className="space-y-6">
        {detailedResults?.map((item, index) => (
          <div
            key={index}
            className="bg-white border rounded-2xl shadow-sm p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs px-3 py-1 bg-slate-100 rounded-full">
                Question {index + 1}
              </span>

              {item.isCorrect ? (
                <CheckCircle2 className="text-emerald-500" />
              ) : (
                <XCircle className="text-rose-500" />
              )}
            </div>

            <h4 className="font-medium text-slate-900 mb-4">
              {item.question}
            </h4>

            <div className="space-y-3">
              {item.options?.map((opt, i) => {
                const isSelected = opt === item.selectedAnswer;
                const isCorrect = opt === item.correctAnswer;

                return (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border text-sm ${
                      isCorrect
                        ? "bg-emerald-50 border-emerald-400"
                        : isSelected
                        ? "bg-rose-50 border-rose-400"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    {opt}
                  </div>
                );
              })}
            </div>

            {item.explanation && (
              <div className="mt-6 bg-slate-50 p-4 rounded-xl text-sm text-slate-600">
                <p className="font-semibold mb-2">Explanation</p>
                {item.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to={documentId ? `/documents/${documentId}` : "#"}
          className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition"
        >
          <ArrowLeft size={16} />
          Return to Document
        </Link>
      </div>
    </div>
  );
};

export default QuizResultPage;