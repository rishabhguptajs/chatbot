"use client";

import React from "react";

export default function StreamingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-1">
      <div className="w-1.5 h-1.5 rounded-full bg-claude-rust animate-pulse-dot" />
      <div className="w-1.5 h-1.5 rounded-full bg-claude-rust animate-pulse-dot animation-delay-200" />
      <div className="w-1.5 h-1.5 rounded-full bg-claude-rust animate-pulse-dot animation-delay-400" />
    </div>
  );
}
