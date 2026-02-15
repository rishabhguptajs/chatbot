"use client";

import React, { useState, useRef, useCallback } from "react";
import { Send, ImagePlus } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");
  const [isMultiLine, setIsMultiLine] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput("");
    setIsMultiLine(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [input, disabled, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInput(e.target.value);
      const textarea = e.target;
      textarea.style.height = "auto";
      const scrollH = textarea.scrollHeight;
      textarea.style.height = `${Math.min(scrollH, 160)}px`;
      setIsMultiLine(scrollH > 40);
    },
    []
  );

  const hasInput = input.trim().length > 0;

  return (
    <div className="border-t border-claude-dark-border bg-claude-dark/80 backdrop-blur-sm px-4 md:px-6 py-4">
      <div className="max-w-4xl mx-auto">
        <div
          className={`flex gap-3 bg-claude-dark-card border border-claude-dark-border
                     rounded-2xl px-4 py-3
                     focus-within:border-claude-rust/50 focus-within:ring-1 focus-within:ring-claude-rust/20
                     transition-all duration-150 ${
                       isMultiLine ? "items-end" : "items-center"
                     }`}
        >
          {/* Image / attach button */}
          <button
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center text-claude-text-secondary hover:text-claude-rust
                       hover:bg-claude-rust/10 rounded-lg transition-colors duration-150"
            title="Attach product image"
          >
            <ImagePlus size={18} />
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask me about products, deals, sizing, tracking..."
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent text-claude-text-primary placeholder-claude-text-secondary
                       text-sm resize-none outline-none leading-[1.6] min-h-[36px] max-h-[160px]
                       disabled:opacity-50"
            style={{ paddingTop: "6px", paddingBottom: "6px" }}
          />

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!hasInput || disabled}
            className={`flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-150 ${
              hasInput && !disabled
                ? "bg-claude-rust hover:bg-claude-rust-hover text-white shadow-md shadow-claude-rust/25"
                : "bg-claude-dark-border text-claude-mid-dark cursor-not-allowed"
            }`}
            title="Send message"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-[10px] text-claude-text-secondary text-center mt-2">
          I can help with product recommendations, order tracking, returns &
          more. Press Enter to send.
        </p>
      </div>
    </div>
  );
}
