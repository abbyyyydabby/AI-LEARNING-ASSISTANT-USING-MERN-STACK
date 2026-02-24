import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";

import flashcardService from "../../services/flashcardService";
import aiService from "../../services/aiService";
import PageHeader from "../../components/common/PageHeader";
import Spinner from "../../components/common/Spinner";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import Flashcard from "../../components/flashcards/Flashcard";

const FlashcardPage = () => {
  const { id: documentId } = useParams();

  const [flashcardSet, setFlashcardSet] = useState(null);
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchFlashcards = async () => {
    setLoading(true);
    try {
      const response =
        await flashcardService.getFlashcardsForDocument(documentId);

      const data =
        response?.data?.data ??
        response?.data ??
        [];

      const setData = Array.isArray(data) ? data[0] : data;

      const cards = setData?.cards ?? [];

      setFlashcardSet(setData ?? null);
      setFlashcards(cards);
      setCurrentCardIndex(0);
    } catch (error) {
      toast.error("Failed to fetch flashcards.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (documentId) fetchFlashcards();
  }, [documentId]);

  const handleGenerateFlashcards = async () => {
    setGenerating(true);
    try {
      await aiService.generateFlashcards(documentId);
      toast.success("Flashcards generated successfully!");
      await fetchFlashcards();
    } catch (error) {
      toast.error(
        error?.message || "Failed to generate flashcards."
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleNextCard = () => {
    if (!flashcards.length) return;

    setCurrentCardIndex((prev) =>
      prev + 1 >= flashcards.length ? 0 : prev + 1
    );
  };

  const handlePrevCard = () => {
    if (!flashcards.length) return;

    setCurrentCardIndex((prev) =>
      prev - 1 < 0 ? flashcards.length - 1 : prev - 1
    );
  };

  const handleDeleteFlashcardSet = async () => {
    if (!flashcardSet?._id) return;

    setDeleting(true);
    try {
      await flashcardService.deleteFlashcardSet(
        flashcardSet._id
      );
      toast.success("Flashcard set deleted successfully!");
      setIsDeleteModalOpen(false);
      await fetchFlashcards();
    } catch (error) {
      toast.error(
        error?.message ||
          "Failed to delete flashcard set."
      );
    } finally {
      setDeleting(false);
    }
  };

  const renderFlashcardContent = () => {
    if (loading) return <Spinner />;

    if (!flashcards.length) {
      return (
        <EmptyState
          title="No Flashcards Yet"
          description="Generate flashcards from your document to start learning."
        />
      );
    }

    const currentCard =
      flashcards[currentCardIndex];

    if (!currentCard) return null;

    return (
      <div className="flex flex-col items-center space-y-6 mt-10">
        <div className="w-full max-w-xl min-h-[320px]">
          <Flashcard flashcard={currentCard} />
        </div>

        <div className="flex items-center gap-6">
          <Button
            onClick={handlePrevCard}
            variant="secondary"
            disabled={flashcards.length <= 1}
          >
            <ChevronLeft size={16} /> Previous
          </Button>

          <span className="text-sm text-neutral-600">
            {currentCardIndex + 1} / {flashcards.length}
          </span>

          <Button
            onClick={handleNextCard}
            variant="secondary"
            disabled={flashcards.length <= 1}
          >
            Next <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="mb-4">
        <Link
          to={`/documents/${documentId}`}
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Document
        </Link>
      </div>

      <PageHeader title="Flashcards">
        {!loading && flashcards.length > 0 && (
          <Button
            onClick={() => setIsDeleteModalOpen(true)}
            disabled={deleting}
          >
            <Trash2 size={16} /> Delete Set
          </Button>
        )}

        {!loading && flashcards.length === 0 && (
          <Button
            onClick={handleGenerateFlashcards}
            disabled={generating}
          >
            {generating ? (
              <Spinner />
            ) : (
              <>
                <Plus size={16} /> Generate Flashcards
              </>
            )}
          </Button>
        )}
      </PageHeader>

      {renderFlashcardContent()}

      {isDeleteModalOpen && (
        <Modal
          onClose={() =>
            setIsDeleteModalOpen(false)
          }
          title="Confirm Delete Flashcard Set"
        >
          <div className="space-y-4">
            <p className="text-sm text-neutral-600">
              Are you sure you want to delete all flashcards
              for this document? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="secondary"
                onClick={() =>
                  setIsDeleteModalOpen(false)
                }
                disabled={deleting}
              >
                Cancel
              </Button>

              <Button
                onClick={handleDeleteFlashcardSet}
                disabled={deleting}
                className="bg-red-500 hover:bg-red-600"
              >
                {deleting ? "Deleting..." : "Delete"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default FlashcardPage;