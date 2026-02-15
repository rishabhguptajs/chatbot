"use client";

import React, { useRef, useEffect } from "react";
import type { Message } from "@/types";
import MessageBubble from "./MessageBubble";
import {
  ShoppingBag,
  PackageSearch,
  Truck,
  RotateCcw,
  Sparkles,
} from "lucide-react";

interface MessageListProps {
  messages: Message[];
  onSuggestionClick?: (text: string) => void;
}

const SUGGESTIONS = [
  {
    icon: PackageSearch,
    text: "Find me running shoes under ₹15,000",
    label: "Product Search",
  },
  {
    icon: Sparkles,
    text: "Compare the best phones under ₹80,000",
    label: "Compare",
  },
  {
    icon: Truck,
    text: "What are the shipping options for electronics?",
    label: "Shipping Info",
  },
  {
    icon: RotateCcw,
    text: "What's the return policy for headphones?",
    label: "Returns",
  },
];

export default function MessageList({
  messages,
  onSuggestionClick,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, messages[messages.length - 1]?.content]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        {/* Hero icon */}
        <div className="w-16 h-16 rounded-2xl bg-claude-rust/10 border border-claude-rust/20 flex items-center justify-center mb-5">
          <ShoppingBag size={28} className="text-claude-rust" />
        </div>

        <h2 className="text-xl font-semibold text-claude-text-primary mb-2">
          Hey! How can I help you shop today?
        </h2>
        <p className="text-claude-text-secondary text-sm max-w-md leading-relaxed">
          I can find products, compare options, check prices, track orders, and
          answer questions about shipping & returns — all from our catalog.
        </p>

        {/* Suggestion cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
          {SUGGESTIONS.map((s) => (
            <button
              key={s.text}
              onClick={() => onSuggestionClick?.(s.text)}
              className="flex items-start gap-3 text-left bg-claude-dark-card border border-claude-dark-border
                         hover:border-claude-rust/40 hover:bg-claude-dark-border
                         text-claude-text-secondary hover:text-claude-text-primary
                         px-4 py-3 rounded-xl transition-all duration-150 group"
            >
              <div className="w-8 h-8 rounded-lg bg-claude-rust/10 border border-claude-rust/20 flex items-center justify-center flex-shrink-0 group-hover:bg-claude-rust/20 transition-colors">
                <s.icon size={15} className="text-claude-rust" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-claude-rust mb-0.5">
                  {s.label}
                </p>
                <p className="text-xs leading-relaxed">{s.text}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-5">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
