"use client";

import React, { useState, useCallback } from "react";
import { Upload, CheckCircle, Loader2 } from "lucide-react";

interface FileUploadTabProps {
  onUpload: (name: string, type: "pdf" | "text") => void;
}

export default function FileUploadTab({ onUpload }: FileUploadTabProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const simulateUpload = useCallback(
    async (fileName: string) => {
      setUploading(true);
      setUploadedFile(null);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const type = fileName.endsWith(".pdf") ? "pdf" : "text";
      onUpload(fileName, type);

      setUploadedFile(fileName);
      setUploading(false);

      setTimeout(() => setUploadedFile(null), 3000);
    },
    [onUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) simulateUpload(file.name);
    },
    [simulateUpload]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) simulateUpload(file.name);
      e.target.value = "";
    },
    [simulateUpload]
  );

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          dragActive
            ? "border-claude-rust bg-claude-rust/5"
            : "border-claude-dark-border hover:border-claude-mid-dark"
        }`}
      >
        <input
          type="file"
          accept=".pdf,.txt,.md,.csv,.xlsx"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={uploading}
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <Loader2 size={32} className="text-claude-rust animate-spin" />
            <p className="text-sm text-claude-text-secondary">
              Indexing product data...
            </p>
          </div>
        ) : uploadedFile ? (
          <div className="flex flex-col items-center gap-3">
            <CheckCircle size={32} className="text-green-400" />
            <p className="text-sm text-green-400">
              {uploadedFile} indexed successfully!
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-claude-rust/10 border border-claude-rust/20 flex items-center justify-center">
              <Upload size={22} className="text-claude-rust" />
            </div>
            <div>
              <p className="text-sm font-medium text-claude-text-primary">
                Drop your catalog here or{" "}
                <span className="text-claude-rust">browse</span>
              </p>
              <p className="text-xs text-claude-text-secondary mt-1">
                Product catalogs, pricing sheets, policy docs — PDF, TXT, CSV,
                XLSX
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
