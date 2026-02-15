"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Settings, ShoppingBag } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-claude-dark-border bg-claude-dark/90 backdrop-blur-sm sticky top-0 z-50">
      {/* Logo / Brand */}
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="w-8 h-8 rounded-lg bg-claude-rust flex items-center justify-center shadow-lg shadow-claude-rust/20">
          <ShoppingBag size={16} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-claude-text-primary group-hover:text-claude-light transition-colors">
            ShopAssist AI
          </h1>
          <p className="text-[10px] text-claude-text-secondary -mt-0.5">
            Your personal shopping helper
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex items-center gap-1">
        <Link
          href="/"
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
            pathname === "/"
              ? "bg-claude-rust/15 text-claude-rust"
              : "text-claude-text-secondary hover:text-claude-text-primary hover:bg-claude-dark-card"
          }`}
        >
          <MessageSquare size={16} />
          <span className="hidden sm:inline">Chat</span>
        </Link>
        <Link
          href="/admin"
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
            pathname === "/admin"
              ? "bg-claude-rust/15 text-claude-rust"
              : "text-claude-text-secondary hover:text-claude-text-primary hover:bg-claude-dark-card"
          }`}
        >
          <Settings size={16} />
          <span className="hidden sm:inline">Admin</span>
        </Link>
      </nav>
    </header>
  );
}
