import React, { useState, useEffect } from "react";
import { Upload, FileText, Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import documentService from "../../services/documentService";
import Spinner from "../../components/common/Spinner";
import Button from "../../components/common/Button";
import DocumentCard from "../../components/documents/DocumentCard";

const DocumentListPage = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploading, setUploading] = useState(false);

  // ================= FETCH DOCUMENTS =================
  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const data = await documentService.getDocuments();
      setDocuments(data || []);
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.error || "Failed to fetch documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // ================= FILE CHANGE =================
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadFile(file);
    setUploadTitle(file.name.replace(/\.[^/.]+$/, ""));
  };

  // ================= UPLOAD =================
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!uploadFile || !uploadTitle.trim()) {
      toast.error("Please provide title and PDF file");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", uploadFile);
      formData.append("title", uploadTitle);

      await documentService.uploadDocument(formData);

      toast.success("Document uploaded successfully");
      setIsUploadModalOpen(false);
      setUploadFile(null);
      setUploadTitle("");
      fetchDocuments();
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.error || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  // ================= DELETE =================
  const handleDeleteRequest = async (doc) => {
    try {
      await documentService.deleteDocument(doc._id);
      toast.success("Document deleted");
      setDocuments((prev) => prev.filter((d) => d._id !== doc._id));
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  // ================= RENDER CONTENT =================
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <Spinner />
        </div>
      );
    }

    if (!documents.length) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-lg mb-6">
              <FileText className="w-10 h-10 text-slate-400" strokeWidth={1.5} />
            </div>

            <h3 className="text-xl font-medium text-slate-900 mb-2">
              No Documents Yet
            </h3>

            <p className="text-sm text-slate-500 mb-6">
              Get started by uploading your first PDF document.
            </p>

            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-sm font-semibold rounded-xl transition-all"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              Upload Document
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {documents.map((doc) => (
          <DocumentCard
            key={doc._id}
            document={doc}
            onDelete={handleDeleteRequest}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[length:16px_16px] opacity-30 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-medium text-slate-900 mb-2">
              My Documents
            </h1>
            <p className="text-slate-500 text-sm">
              Manage and organize your learning materials
            </p>
          </div>

          {documents.length > 0 && (
            <Button onClick={() => setIsUploadModalOpen(true)}>
              <Upload className="w-4 h-4" strokeWidth={2.5} />
              Upload Document
            </Button>
          )}
        </div>

        {renderContent()}
      </div>

      {/* ================= MODAL ================= */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">

            <button
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-700"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-semibold text-slate-900 mb-1">
              Upload New Document
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Add a PDF document to your library
            </p>

            <form onSubmit={handleUpload} className="space-y-6">

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2 tracking-wide">
                  DOCUMENT TITLE
                </label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g., React Interview Prep"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2 tracking-wide">
                  PDF FILE
                </label>

                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-2xl cursor-pointer hover:border-emerald-400 bg-slate-50"
                >
                  <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6 text-emerald-600" strokeWidth={2} />
                  </div>

                  {uploadFile ? (
                    <p className="text-sm font-medium text-slate-800">
                      {uploadFile.name}
                    </p>
                  ) : (
                    <>
                      <p className="text-sm font-medium text-emerald-600">
                        Click to upload
                      </p>
                      <p className="text-xs text-slate-400">
                        or drag and drop
                      </p>
                    </>
                  )}

                  <p className="text-xs text-slate-400 mt-2">
                    PDF up to 10MB
                  </p>

                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf"
                    required
                  />
                </label>
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  disabled={uploading}
                  className="px-6 py-2 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={uploading}
                  className="px-8 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold"
                >
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentListPage;