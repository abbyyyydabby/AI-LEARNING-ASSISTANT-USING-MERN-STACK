import React, { useState } from "react";
import { Star } from "lucide-react";

const Flashcard = ({ card, onToggleStar }) => {
  const [flipped, setFlipped] = useState(false);

  if (!card) return null;

  return (
    <div className="flex justify-center">
      <div
        className="relative w-[750px] h-[360px] perspective cursor-pointer"
        onClick={() => setFlipped(!flipped)}
      >
        <div
          className={`relative w-full h-full duration-700 preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* FRONT */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-3xl shadow-xl border border-slate-200 flex flex-col justify-center items-center px-12">
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar(card._id);
              }}
              className="absolute top-6 right-6"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                card.isStarred
                  ? "bg-yellow-400 text-white shadow-md"
                  : "bg-slate-100 text-slate-400"
              }`}>
                <Star
                  size={20}
                  className={card.isStarred ? "fill-white" : ""}
                />
              </div>
            </button>

            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-md mb-6">
              MEDIUM
            </span>

            <h2 className="text-2xl font-semibold text-center text-slate-800 leading-relaxed">
              {card.question}
            </h2>

            <p className="text-sm text-slate-400 mt-10">
              ↻ Click to reveal answer
            </p>
          </div>

          {/* BACK */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-3xl shadow-xl flex flex-col justify-center items-center px-12">
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar(card._id);
              }}
              className="absolute top-6 right-6"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                card.isStarred
                  ? "bg-yellow-400 text-white shadow-md"
                  : "bg-white/20 text-white"
              }`}>
                <Star
                  size={20}
                  className={card.isStarred ? "fill-white" : ""}
                />
              </div>
            </button>

            <h2 className="text-2xl font-semibold text-center leading-relaxed">
              {card.answer}
            </h2>

            <p className="text-sm text-white/70 mt-10">
              ↻ Click to see question
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;