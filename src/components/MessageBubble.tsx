"use client";

import React from "react";
import { User, ShoppingBag } from "lucide-react";
import type { Message } from "@/types";
import MarkdownRenderer from "./MarkdownRenderer";
import CitationsList from "./CitationsList";
import ProductCarousel from "./ProductCarousel";
import StreamingIndicator from "./StreamingIndicator";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 w-full animate-fade-in ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* Assistant avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-claude-rust/15 border border-claude-rust/30 flex items-center justify-center mt-1">
          <ShoppingBag size={14} className="text-claude-rust" />
        </div>
      )}

      {/* Message content */}
      <div
        className={`max-w-[85%] lg:max-w-[75%] ${
          isUser
            ? "bg-claude-rust text-white rounded-2xl rounded-br-md px-4 py-3"
            : "bg-claude-dark-card border border-claude-dark-border rounded-2xl rounded-bl-md px-5 py-4"
        }`}
      >
        {isUser ? (
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        ) : (
          <>
            {message.content ? (
              <MarkdownRenderer content={message.content} />
            ) : null}
            {message.isStreaming && !message.content && <StreamingIndicator />}
            {message.isStreaming && message.content && (
              <span className="inline-block w-0.5 h-4 bg-claude-rust animate-pulse ml-0.5 align-middle" />
            )}
            {!message.isStreaming && message.products && message.products.length > 0 && (
              <ProductCarousel products={message.products} />
            )}
            {!message.isStreaming &&
              message.citations &&
              message.citations.length > 0 && (
                <CitationsList citations={message.citations} />
              )}
          </>
        )}

        {/* Timestamp */}
        <div
          className={`mt-2 text-[10px] ${
            isUser ? "text-white/60 text-right" : "text-claude-text-secondary"
          }`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      {/* User avatar */}
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-claude-dark-card border border-claude-dark-border flex items-center justify-center mt-1">
          <User size={14} className="text-claude-text-secondary" />
        </div>
      )}
    </div>
  );
}
