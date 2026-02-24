import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Sparkles, TrendingUp } from "lucide-react";
import moment from "moment";

const FlashcardSetCard = ({ flashcardSet }) => {
  const navigate = useNavigate();

  const handleStudyNow = () => {
    const docId =
      flashcardSet?.documentId?._id ||
      flashcardSet?.documentId;

    if (!docId) return;

    navigate(`/documents/${docId}/flashcards`);
  };

  const cards = flashcardSet?.cards ?? [];
  const reviewedCount = cards.filter(
    (card) => card?.lastReviewed
  ).length;

  const totalCards = cards.length;

  const progressPercentage =
    totalCards > 0
      ? Math.round(
          (reviewedCount / totalCards) * 100
        )
      : 0;

  return (
    <div
      className="group relative bg-white border rounded-2xl p-6 cursor-pointer transition-all hover:shadow-lg"
      onClick={handleStudyNow}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-emerald-600" />
        </div>

        <div className="flex-1">
          <h3 className="text-base font-semibold line-clamp-2">
            {flashcardSet?.documentId?.title}
          </h3>

          <p className="text-xs text-slate-500 uppercase">
            Created{" "}
            {moment(flashcardSet?.createdAt).fromNow()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-4">
        <div className="px-3 py-1 bg-slate-100 rounded-lg text-sm font-semibold">
          {totalCards} Cards
        </div>

        {reviewedCount > 0 && (
          <div className="flex items-center gap-1 px-3 py-1 bg-emerald-50 rounded-lg text-sm font-semibold text-emerald-700">
            <TrendingUp size={14} />
            {progressPercentage}%
          </div>
        )}
      </div>

      <div className="mt-6">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleStudyNow();
          }}
          className="w-full h-11 bg-emerald-600 text-white rounded-xl font-semibold text-sm hover:bg-emerald-700 transition"
        >
          <span className="flex items-center justify-center gap-2">
            <Sparkles size={16} />
            Study Now
          </span>
        </button>
      </div>
    </div>
  );
};

export default FlashcardSetCard;