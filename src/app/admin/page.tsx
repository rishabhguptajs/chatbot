"use client";

import React, { useState, useCallback } from "react";
import Header from "@/components/Header";
import FileUploadTab from "@/components/admin/FileUploadTab";
import TextInputTab from "@/components/admin/TextInputTab";
import DocumentList from "@/components/admin/DocumentList";
import { Upload, Type, Database, FileText, HardDrive, ShoppingBag } from "lucide-react";
import type { UploadedDocument } from "@/types";
import { DUMMY_DOCUMENTS, generateId } from "@/lib/dummy-data";

type Tab = "upload" | "text";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("upload");
  const [documents, setDocuments] =
    useState<UploadedDocument[]>(DUMMY_DOCUMENTS);

  const handleUpload = useCallback((name: string, type: "pdf" | "text") => {
    const newDoc: UploadedDocument = {
      id: generateId(),
      name,
      type,
      size:
        type === "pdf"
          ? `${(Math.random() * 5 + 0.5).toFixed(1)} MB`
          : `${Math.floor(Math.random() * 500 + 10)} KB`,
      uploadedAt: new Date(),
      status: "processed",
      chunks: Math.floor(Math.random() * 100) + 10,
    };
    setDocuments((prev) => [newDoc, ...prev]);
  }, []);

  const handleDelete = useCallback((id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  }, []);

  const totalChunks = documents.reduce((sum, d) => sum + (d.chunks || 0), 0);
  const processedCount = documents.filter(
    (d) => d.status === "processed"
  ).length;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 px-4 md:px-6 py-8 max-w-5xl mx-auto w-full">
        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-claude-text-primary flex items-center gap-3">
            <ShoppingBag size={24} className="text-claude-rust" />
            Product Knowledge Base
          </h1>
          <p className="text-sm text-claude-text-secondary mt-1 ml-9">
            Upload product catalogs, pricing sheets, policies & FAQs to power the shopping assistant
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="card flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-claude-rust/10 border border-claude-rust/20 flex items-center justify-center">
              <FileText size={18} className="text-claude-rust" />
            </div>
            <div>
              <p className="text-2xl font-bold text-claude-text-primary">
                {documents.length}
              </p>
              <p className="text-xs text-claude-text-secondary">
                Catalogs & Docs
              </p>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <Database size={18} className="text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-claude-text-primary">
                {totalChunks}
              </p>
              <p className="text-xs text-claude-text-secondary">
                Product Entries Indexed
              </p>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <HardDrive size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-claude-text-primary">
                {processedCount}/{documents.length}
              </p>
              <p className="text-xs text-claude-text-secondary">Processed</p>
            </div>
          </div>
        </div>

        {/* Upload section */}
        <div className="card mb-8">
          <h2 className="text-lg font-semibold text-claude-text-primary mb-4 flex items-center gap-2">
            <Upload size={18} className="text-claude-rust" />
            Add Catalog or Policy Docs
          </h2>

          {/* Tabs */}
          <div className="flex gap-1 mb-5 bg-claude-dark rounded-lg p-1 w-fit">
            <button
              onClick={() => setActiveTab("upload")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                activeTab === "upload"
                  ? "bg-claude-rust text-white shadow-sm"
                  : "text-claude-text-secondary hover:text-claude-text-primary"
              }`}
            >
              <Upload size={15} />
              File Upload
            </button>
            <button
              onClick={() => setActiveTab("text")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                activeTab === "text"
                  ? "bg-claude-rust text-white shadow-sm"
                  : "text-claude-text-secondary hover:text-claude-text-primary"
              }`}
            >
              <Type size={15} />
              Paste Product Data
            </button>
          </div>

          {activeTab === "upload" ? (
            <FileUploadTab onUpload={handleUpload} />
          ) : (
            <TextInputTab onUpload={handleUpload} />
          )}
        </div>

        {/* Document list */}
        <div>
          <h2 className="text-lg font-semibold text-claude-text-primary mb-4 flex items-center gap-2">
            <Database size={18} className="text-claude-rust" />
            Uploaded Catalogs
            <span className="text-xs font-normal text-claude-text-secondary bg-claude-dark-card border border-claude-dark-border px-2 py-0.5 rounded-full">
              {documents.length}
            </span>
          </h2>
          <DocumentList documents={documents} onDelete={handleDelete} />
        </div>
      </main>
    </div>
  );
}
