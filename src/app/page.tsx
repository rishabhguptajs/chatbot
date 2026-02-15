"use client";

import React, { useState, useCallback } from "react";
import Header from "@/components/Header";
import MessageList from "@/components/MessageList";
import ChatInput from "@/components/ChatInput";
import { Trash2 } from "lucide-react";
import type { Message } from "@/types";
import { generateId, getDummyResponse } from "@/lib/dummy-data";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  const handleSend = useCallback(
    async (content: string) => {
      if (isStreaming) return;

      const userMessage: Message = {
        id: generateId(),
        role: "user",
        content,
        timestamp: new Date(),
      };

      const assistantId = generateId();
      const assistantMessage: Message = {
        id: assistantId,
        role: "assistant",
        content: "",
        isStreaming: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage, assistantMessage]);
      setIsStreaming(true);

      const { text, citations, products } = getDummyResponse();

      // Stream word by word
      const words = text.split(" ");
      let accumulated = "";

      for (let i = 0; i < words.length; i++) {
        accumulated += (i === 0 ? "" : " ") + words[i];
        const currentContent = accumulated;

        const delay = Math.floor(Math.random() * 25) + 10;
        await new Promise((resolve) => setTimeout(resolve, delay));

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId ? { ...msg, content: currentContent } : msg
          )
        );
      }

      // Finalize
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? { ...msg, isStreaming: false, citations, products }
            : msg
        )
      );

      setIsStreaming(false);
    },
    [isStreaming]
  );

  return (
    <div className="flex flex-col h-screen">
      {/* Header with clear chat */}
      <div className="relative">
        <Header />
        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="absolute right-20 top-1/2 -translate-y-1/2 flex items-center gap-1.5
                       text-xs text-claude-text-secondary hover:text-red-400
                       px-2.5 py-1.5 rounded-lg hover:bg-red-500/10 transition-all duration-150"
            title="Clear chat"
          >
            <Trash2 size={14} />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>

      {/* Messages */}
      <MessageList messages={messages} onSuggestionClick={handleSend} />

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={isStreaming} />
    </div>
  );
}
