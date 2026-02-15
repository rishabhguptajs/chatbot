"use client";

import React from "react";
import { FileText, ExternalLink } from "lucide-react";
import type { Citation } from "@/types";

interface CitationsListProps {
  citations: Citation[];
}

export default function CitationsList({ citations }: CitationsListProps) {
  if (!citations || citations.length === 0) return null;

  return (
    <div className="mt-3 pt-3 border-t border-claude-dark-border">
      <div className="flex items-center gap-1.5 mb-2">
        <FileText size={13} className="text-claude-rust" />
        <span className="text-xs font-medium text-claude-text-secondary uppercase tracking-wider">
          Sources from Knowledge Base
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {citations.map((citation, index) => (
          <button
            key={`${citation.fileName}-${index}`}
            className="group flex items-center gap-2 bg-claude-dark hover:bg-claude-dark-border
                       border border-claude-dark-border hover:border-claude-mid-dark
                       rounded-lg px-3 py-2 transition-all duration-150 text-left max-w-xs"
            title={citation.snippet || citation.fileName}
          >
            <div className="flex-shrink-0 w-6 h-6 bg-claude-rust/15 rounded flex items-center justify-center">
              <FileText size={12} className="text-claude-rust" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-claude-text-primary truncate">
                {citation.fileName}
              </p>
              <p className="text-[10px] text-claude-text-secondary">
                {citation.location}
              </p>
            </div>
            <ExternalLink
              size={11}
              className="text-claude-text-secondary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
