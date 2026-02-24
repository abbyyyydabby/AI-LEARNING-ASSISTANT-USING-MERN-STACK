import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  Brain,
  Trash2,
  X,
} from "lucide-react";
import moment from "moment";
import toast from "react-hot-toast";

import flashcardService from "../../services/flashcardService";
import aiService from "../../services/aiService";
import Spinner from "../../components/common/Spinner";
import Flashcard from "./Flashcard";

const FlashcardManager = ({ documentId }) => {
  const [flashcardSets, setFlashcardSets] = useState([]);
  const [selectedSet, setSelectedSet] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [setToDelete, setSetToDelete] = useState(null);

  useEffect(() => {
    if (documentId) fetchFlashcards();
  }, [documentId]);

  const fetchFlashcards = async () => {
    setLoading(true);
    try {
      const res =
        await flashcardService.getFlashcardsForDocument(documentId);
      setFlashcardSets(res.data || []);
    } catch {
      toast.error("Failed to load flashcards");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      await aiService.generateFlashcards(documentId);
      toast.success("Flashcards generated successfully!");
      fetchFlashcards();
    } catch {
      toast.error("Failed to generate flashcards");
    } finally {
      setGenerating(false);
    }
  };

  /* ---------------- DELETE LOGIC ---------------- */

  const openDeleteModal = (set, e) => {
    e.stopPropagation();
    setSetToDelete(set);
    setDeleteModalOpen(true);
  };

  const handleDeleteSet = async () => {
    if (!setToDelete) return;

    try {
      await flashcardService.deleteFlashcardSet(setToDelete._id);

      setFlashcardSets((prev) =>
        prev.filter((s) => s._id !== setToDelete._id)
      );

      toast.success("Flashcard set deleted successfully!");

      setDeleteModalOpen(false);
      setSetToDelete(null);
    } catch {
      toast.error("Failed to delete flashcard set");
    }
  };

  /* ---------------- REVIEW ---------------- */

  const handleNext = () => {
    if (!selectedSet?.cards?.length) return;

    setCurrentIndex(
      (prev) => (prev + 1) % selectedSet.cards.length
    );

    toast.success("Flashcard reviewed!");
  };

  const handlePrev = () => {
    if (!selectedSet?.cards?.length) return;

    setCurrentIndex(
      (prev) =>
        (prev - 1 + selectedSet.cards.length) %
        selectedSet.cards.length
    );

    toast.success("Flashcard reviewed!");
  };

  /* ---------------- STAR ---------------- */

  const handleToggleStar = (cardId) => {
    const updatedSets = flashcardSets.map((set) => {
      if (set._id !== selectedSet._id) return set;

      return {
        ...set,
        cards: set.cards.map((card) =>
          card._id === cardId
            ? { ...card, isStarred: !card.isStarred }
            : card
        ),
      };
    });

    setFlashcardSets(updatedSets);

    const updatedSelected = updatedSets.find(
      (s) => s._id === selectedSet._id
    );

    setSelectedSet(updatedSelected);

    toast.success("Flashcard starred status updated!");
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  /* ================= VIEWER ================= */

  if (selectedSet) {
    return (
      <div className="space-y-10">
        <button
          onClick={() => setSelectedSet(null)}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Sets
        </button>

        <Flashcard
          card={selectedSet.cards[currentIndex]}
          onToggleStar={handleToggleStar}
        />

        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            onClick={handlePrev}
            className="px-6 py-3 bg-slate-100 rounded-xl hover:bg-slate-200 transition flex items-center"
          >
            <ChevronLeft size={18} />
            <span className="ml-2">Previous</span>
          </button>

          <div className="px-6 py-3 bg-slate-50 rounded-xl text-sm font-medium">
            {currentIndex + 1} / {selectedSet.cards.length}
          </div>

          <button
            onClick={handleNext}
            className="px-6 py-3 bg-slate-100 rounded-xl hover:bg-slate-200 transition flex items-center"
          >
            <span className="mr-2">Next</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  /* ================= SET LIST ================= */

  return (
    <>
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Your Flashcard Sets
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {flashcardSets.length} set available
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition disabled:opacity-60"
          >
            <Sparkles size={16} />
            Generate New Set
          </button>
        </div>

        <div className="flex flex-wrap gap-6">
          {flashcardSets.map((set) => (
            <div
              key={set._id}
              onClick={() => {
                setSelectedSet(set);
                setCurrentIndex(0);
              }}
              className="relative w-[300px] bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-md transition cursor-pointer"
            >
              {/* Trash Icon */}
              <button
                onClick={(e) => openDeleteModal(set, e)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500"
              >
                <Trash2 size={18} />
              </button>

              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-emerald-600" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-1">
                {set.title || "Flashcard Set"}
              </h3>

              <p className="text-xs text-slate-400 uppercase tracking-wide mb-4">
                Created {moment(set.createdAt).format("MMM DD, YYYY")}
              </p>

              <div className="inline-block px-3 py-1 text-sm rounded-lg bg-emerald-100 text-emerald-700 font-medium">
                {set.cards?.length || 0} cards
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= DELETE MODAL ================= */}

      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[450px] p-8 relative">
            <button
              onClick={() => setDeleteModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X size={18} />
            </button>

            <h2 className="text-lg font-semibold mb-4">
              Delete Flashcard Set?
            </h2>

            <p className="text-sm text-slate-600 mb-6">
              Are you sure you want to delete this flashcard set?
              This action cannot be undone and all cards will be permanently removed.
            </p>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteSet}
                className="px-5 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition shadow-md"
              >
                Delete Set
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FlashcardManager;