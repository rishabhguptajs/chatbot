"use client";

import React from "react";
import { FileText, Trash2, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import type { UploadedDocument } from "@/types";

interface DocumentListProps {
  documents: UploadedDocument[];
  onDelete: (id: string) => void;
}

export default function DocumentList({ documents, onDelete }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 rounded-xl bg-claude-dark-card border border-claude-dark-border flex items-center justify-center mx-auto mb-3">
          <FileText size={22} className="text-claude-text-secondary" />
        </div>
        <p className="text-sm text-claude-text-secondary">No documents uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {documents.map((doc) => (
        <div
          key={doc.id}
          className="flex items-center gap-4 bg-claude-dark-card border border-claude-dark-border
                     rounded-xl px-4 py-3 hover:border-claude-mid-dark transition-colors group"
        >
          {/* Icon */}
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
              doc.type === "pdf"
                ? "bg-red-500/10 border border-red-500/20"
                : "bg-blue-500/10 border border-blue-500/20"
            }`}
          >
            <FileText
              size={18}
              className={doc.type === "pdf" ? "text-red-400" : "text-blue-400"}
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-claude-text-primary truncate">
              {doc.name}
            </p>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs text-claude-text-secondary">{doc.size}</span>
              <span className="text-claude-dark-border">·</span>
              <span className="text-xs text-claude-text-secondary">
                {doc.uploadedAt.toLocaleDateString()}
              </span>
              {doc.chunks !== undefined && (
                <>
                  <span className="text-claude-dark-border">·</span>
                  <span className="text-xs text-claude-text-secondary">
                    {doc.chunks} chunks
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Status */}
          <div className="flex-shrink-0">
            {doc.status === "processed" && (
              <span className="flex items-center gap-1 text-xs text-green-400">
                <CheckCircle size={13} />
                <span className="hidden sm:inline">Processed</span>
              </span>
            )}
            {doc.status === "processing" && (
              <span className="flex items-center gap-1 text-xs text-claude-rust">
                <Loader2 size={13} className="animate-spin" />
                <span className="hidden sm:inline">Processing</span>
              </span>
            )}
            {doc.status === "failed" && (
              <span className="flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={13} />
                <span className="hidden sm:inline">Failed</span>
              </span>
            )}
          </div>

          {/* Delete */}
          <button
            onClick={() => onDelete(doc.id)}
            className="flex-shrink-0 p-2 text-claude-text-secondary hover:text-red-400
                       hover:bg-red-500/10 rounded-lg transition-all duration-150
                       opacity-0 group-hover:opacity-100"
            title="Delete document"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
