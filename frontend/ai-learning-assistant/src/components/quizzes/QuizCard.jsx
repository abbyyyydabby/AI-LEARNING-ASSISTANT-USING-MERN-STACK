import React from "react";
import { Link } from "react-router-dom";
import { Play, BarChart2, Trash2, Award } from "lucide-react";
import moment from "moment";

const QuizCard = ({ quiz, onDelete }) => {
  const attempted = quiz?.userAnswers?.length > 0;

  return (
    <div className="relative w-[320px] bg-slate-50 border rounded-2xl p-6 hover:shadow-md transition">
      <button
        onClick={() => onDelete(quiz)}
        className="absolute right-4 top-4 text-slate-400 hover:text-red-500"
      >
        <Trash2 size={18} />
      </button>

      <div className="flex items-center gap-2 mb-4 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-lg text-sm font-medium w-fit">
        <Award size={16} />
        Score: {quiz.score || 0}
      </div>

      <h3 className="font-semibold text-slate-900 mb-1">
        {quiz.title || "Generated Quiz"}
      </h3>

      <p className="text-xs text-slate-400 mb-4">
        Created {moment(quiz.createdAt).format("MMM DD, YYYY")}
      </p>

      <div className="mb-6 text-sm bg-slate-200 px-3 py-1 rounded-lg w-fit">
        {quiz.questions.length} Questions
      </div>

      {attempted ? (
        <Link to={`/quizzes/${quiz._id}/results`}>
          <button className="w-full py-3 rounded-xl bg-slate-200 flex items-center justify-center gap-2">
            <BarChart2 size={16} />
            View Results
          </button>
        </Link>
      ) : (
        <Link to={`/quizzes/${quiz._id}`}>
          <button className="w-full py-3 rounded-xl bg-emerald-600 text-white flex items-center justify-center gap-2 hover:bg-emerald-700">
            <Play size={16} />
            Start Quiz
          </button>
        </Link>
      )}
    </div>
  );
};

export default QuizCard;