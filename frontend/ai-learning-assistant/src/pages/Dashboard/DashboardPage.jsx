import React, { useState, useEffect } from "react";
import Spinner from "../../components/common/Spinner";
import progressService from "../../services/progressService";
import toast from "react-hot-toast";
import {
  FileText,
  BookOpen,
  BrainCircuit,
  TrendingUp,
  Clock,
} from "lucide-react";

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await progressService.getDashboardData();
        setDashboardData(data.data);
      } catch (error) {
        toast.error("Failed to fetch dashboard data.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  if (!dashboardData || !dashboardData.overview) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-neutral-500">
        <TrendingUp className="w-10 h-10 mb-4" />
        <p className="text-lg font-medium">
          No dashboard data available.
        </p>
      </div>
    );
  }

  const { overview, recentActivity } = dashboardData;

  const stats = [
    {
      label: "Total Documents",
      value: overview.totalDocuments,
      icon: FileText,
      bg: "bg-blue-100",
      iconColor: "text-blue-600",
      shadow: "shadow-blue-200",
    },
    {
      label: "Total Flashcards",
      value: overview.totalFlashcards,
      icon: BookOpen,
      bg: "bg-purple-100",
      iconColor: "text-purple-600",
      shadow: "shadow-purple-200",
    },
    {
      label: "Total Quizzes",
      value: overview.totalQuizzes,
      icon: BrainCircuit,
      bg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      shadow: "shadow-emerald-200",
    },
  ];

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[length:16px_16px] opacity-30 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-medium text-slate-800">
            Dashboard
          </h1>
          <p className="text-neutral-500 mt-1">
            Track your learning progress and activity
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 shadow-md ${stat.shadow} transition hover:shadow-lg`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-neutral-500 mb-2 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-neutral-800">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg}`}
                  >
                    <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-slate-600" />
            </div>
            <h2 className="text-lg font-semibold text-slate-800">
              Recent Activity
            </h2>
          </div>

          <div className="space-y-4">
            {recentActivity.documents.map((doc) => (
              <div
                key={doc._id}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition"
              >
                <div>
                  <p className="font-medium text-slate-800">
                    Accessed Document: {doc.title}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {new Date(doc.lastAccessed).toLocaleString()}
                  </p>
                </div>
                <button className="text-emerald-600 font-medium hover:underline">
                  View
                </button>
              </div>
            ))}

            {recentActivity.quizzes.map((quiz) => (
              <div
                key={quiz._id}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition"
              >
                <div>
                  <p className="font-medium text-slate-800">
                    Attempted Quiz: {quiz.title}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {quiz.completedAt
                      ? new Date(quiz.completedAt).toLocaleString()
                      : "Invalid Date"}
                  </p>
                </div>
                <button className="text-emerald-600 font-medium hover:underline">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
