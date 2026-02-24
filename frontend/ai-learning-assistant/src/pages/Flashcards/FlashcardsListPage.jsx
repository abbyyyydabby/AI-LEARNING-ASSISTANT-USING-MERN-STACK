import React, { useState, useEffect } from "react";
import flashcardService from "../../services/flashcardService";
import PageHeader from "../../components/common/PageHeader";
import Spinner from "../../components/common/Spinner";
import EmptyState from "../../components/common/EmptyState";
import FlashcardSetCard from "../../components/flashcards/FlashcardSetCard";
import toast from "react-hot-toast";

const FlashcardsListPage = () => {
  const [flashcardSets, setFlashcardSets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFlashcardSets = async () => {
      try {
        const response =
          await flashcardService.getAllFlashcardSets();

        const data =
          response?.data?.data ??
          response?.data ??
          [];

        setFlashcardSets(data);
      } catch (error) {
        toast.error("Failed to fetch flashcard sets.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFlashcardSets();
  }, []);

  if (loading) return <Spinner />;

  if (!flashcardSets.length) {
    return (
      <EmptyState
        title="No Flashcard Sets Found"
        description="You haven't generated any flashcards yet."
      />
    );
  }

  return (
    <div>
      <PageHeader title="All Flashcard Sets" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {flashcardSets.map((set) => (
          <FlashcardSetCard
            key={set._id}
            flashcardSet={set}
          />
        ))}
      </div>
    </div>
  );
};

export default FlashcardsListPage;