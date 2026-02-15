"use client";

import React, { useState, useCallback } from "react";
import { Send, Loader2, CheckCircle } from "lucide-react";

interface TextInputTabProps {
  onUpload: (name: string, type: "text") => void;
}

export default function TextInputTab({ onUpload }: TextInputTabProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!title.trim() || !content.trim()) return;

    setSubmitting(true);
    setSuccess(false);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    const fileName = title.trim().endsWith(".txt")
      ? title.trim()
      : `${title.trim()}.txt`;
    onUpload(fileName, "text");

    setSubmitting(false);
    setSuccess(true);
    setTitle("");
    setContent("");

    setTimeout(() => setSuccess(false), 3000);
  }, [title, content, onUpload]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-claude-text-secondary mb-1.5 uppercase tracking-wider">
          Document Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., winter-sale-2025-pricing"
          className="input-base w-full text-sm"
          disabled={submitting}
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-claude-text-secondary mb-1.5 uppercase tracking-wider">
          Product Data / Policy Content
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste product details, pricing info, FAQs, return policies..."
          rows={8}
          className="input-base w-full text-sm resize-none font-mono"
          disabled={submitting}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || !content.trim() || submitting}
          className="btn-primary flex items-center gap-2"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Indexing...
            </>
          ) : (
            <>
              <Send size={16} />
              Add to Product Knowledge Base
            </>
          )}
        </button>

        {success && (
          <span className="flex items-center gap-1.5 text-sm text-green-400">
            <CheckCircle size={16} />
            Indexed successfully!
          </span>
        )}
      </div>
    </div>
  );
}
