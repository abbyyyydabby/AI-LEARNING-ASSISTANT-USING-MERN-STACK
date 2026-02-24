import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

import documentService from "../../services/documentService";

import Spinner from "../../components/common/Spinner";
import PageHeader from "../../components/common/PageHeader";
import Tabs from "../../components/common/Tabs";

import ChatInterface from "../../components/chat/ChatInterface";
import AIActions from "../../components/ai/AIActions";
import FlashcardManager from "../../components/flashcards/FlashcardManager";
import QuizManager from "../../components/quizzes/QuizManager";

const DocumentDetailPage = () => {
  const { id } = useParams();

  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Content");

  /* ===============================
     FETCH DOCUMENT
  =============================== */

  useEffect(() => {
    if (!id) return;

    const fetchDocument = async () => {
      try {
        setLoading(true);

        const res = await documentService.getDocumentById(id);

        // Defensive: normalize response shape
        const normalized = res?.data ? res : { data: res };

        setDocument(normalized);
      } catch (error) {
        console.error("Document fetch error:", error);
        toast.error("Failed to fetch document.");
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [id]);

  /* ===============================
     RESOLVE PDF URL
  =============================== */

  const pdfUrl = useMemo(() => {
    if (!document?.data?.filePath) return null;

    const filePath = document.data.filePath;

    if (filePath.startsWith("http")) {
      return filePath;
    }

    const baseUrl =
      process.env.REACT_APP_API_URL || "http://localhost:8000";

    return `${baseUrl}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
  }, [document]);

  /* ===============================
     CONTENT TAB
  =============================== */

  const renderContentTab = () => {
    if (!pdfUrl) {
      return (
        <div className="flex justify-center items-center h-[60vh] text-slate-500">
          PDF not available.
        </div>
      );
    }

    return (
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b bg-slate-50">
          <span className="text-sm font-medium text-slate-700">
            Document Viewer
          </span>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-emerald-600 hover:underline"
          >
            <ExternalLink size={16} />
            Open in new tab
          </a>
        </div>

        {/* Viewer */}
        <iframe
          src={pdfUrl}
          title="PDF Viewer"
          className="w-full h-[75vh]"
        />
      </div>
    );
  };

  /* ===============================
     TABS CONFIG
  =============================== */

  const tabs = [
    {
      name: "Content",
      label: "Content",
      content: renderContentTab(),
    },
    {
      name: "Chat",
      label: "Chat",
      content: <ChatInterface documentId={id} />,
    },
    {
      name: "AI Actions",
      label: "AI Actions",
      content: <AIActions documentId={id} />,
    },
    {
      name: "Flashcards",
      label: "Flashcards",
      content: <FlashcardManager documentId={id} />,
    },
    {
      name: "Quizzes",
      label: "Quizzes",
      content: <QuizManager documentId={id} />,
    },
  ];

  /* ===============================
     LOADING / ERROR STATES
  =============================== */

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Spinner />
      </div>
    );
  }

  if (!document?.data) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center text-slate-500">
        Document not found.
      </div>
    );
  }

  /* ===============================
     MAIN RENDER
  =============================== */

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      {/* Back Navigation */}
      <Link
        to="/documents"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft size={16} />
        Back to Documents
      </Link>

      {/* Title */}
      <PageHeader title={document.data.title} />

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
};

export default DocumentDetailPage;