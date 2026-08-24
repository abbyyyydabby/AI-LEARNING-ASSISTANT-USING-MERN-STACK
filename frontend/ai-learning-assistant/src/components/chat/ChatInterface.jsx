import React, { useState, useEffect, useRef } from "react";
import { Send, MessageSquare } from "lucide-react";
import { useParams } from "react-router-dom";
import aiService from "../../services/aiService";
import Spinner from "../../components/common/Spinner";
import MarkdownRenderer from "../../components/common/MarkdownRenderer";

const ChatInterface = () => {
  const { id: documentId } = useParams();

  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await aiService.getChatHistory(documentId);
        setHistory(response.data || []);
      } catch (error) {
        console.error("Chat history error:", error);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchHistory();
  }, [documentId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      content: message,
      timestamp: new Date(),
    };

    setHistory((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const response = await aiService.chat(documentId, message);

      const assistantMessage = {
        role: "assistant",
        content: response.data.answer,
        timestamp: new Date(),
      };

      setHistory((prev) => [...prev, assistantMessage]);
    } catch (error) {
      setHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = (msg, index) => {
    const isUser = msg.role === "user";

    return (
      <div key={index} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
        {!isUser && (
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold mr-3">
            ✨
          </div>
        )}

        <div
          className={`max-w-2xl px-5 py-4 rounded-2xl shadow-sm ${
            isUser
              ? "bg-emerald-500 text-white"
              : "bg-white border border-slate-200 text-slate-800"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
          ) : (
            <MarkdownRenderer content={msg.content} />
          )}
        </div>
      </div>
    );
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-[75vh]">

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
        {history.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
            <MessageSquare size={24} className="text-emerald-500 mb-4" />
            <h3 className="font-semibold text-slate-800">
              Start a conversation
            </h3>
            <p className="text-sm mt-1">
              Ask me anything about the document!
            </p>
          </div>
        )}

        {history.map(renderMessage)}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSendMessage}
        className="flex items-center gap-3 p-4 border-t border-slate-200 bg-white"
      >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask a follow-up question..."
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition disabled:opacity-50"
        >
          {loading ? <Spinner /> : <Send size={18} />}
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;