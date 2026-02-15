"use client";

import React, { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy } from "lucide-react";

interface MarkdownRendererProps {
  content: string;
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : "";
  const codeString = String(children).replace(/\n$/, "");

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = codeString;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [codeString]);

  if (!className) {
    // Inline code
    return (
      <code className="bg-claude-dark/80 text-claude-rust px-1.5 py-0.5 rounded text-sm font-mono border border-claude-dark-border">
        {children}
      </code>
    );
  }

  return (
    <div className="relative group my-4 rounded-lg overflow-hidden border border-claude-dark-border">
      {/* Header bar */}
      <div className="flex items-center justify-between bg-claude-dark px-4 py-2 border-b border-claude-dark-border">
        <span className="text-xs text-claude-text-secondary font-mono uppercase tracking-wider">
          {language || "code"}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-claude-text-secondary
                     hover:text-claude-text-primary transition-colors duration-150
                     px-2 py-1 rounded hover:bg-claude-dark-border"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={13} className="text-green-400" />
              <span className="text-green-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      {/* Code content */}
      <pre className="bg-[#0D0D0C] p-4 overflow-x-auto">
        <code className="text-sm font-mono text-claude-text-primary leading-relaxed">
          {children}
        </code>
      </pre>
    </div>
  );
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose-claude">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-xl font-bold text-claude-text-primary mb-3 mt-5 first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-lg font-semibold text-claude-text-primary mb-2 mt-4 first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-base font-semibold text-claude-text-primary mb-2 mt-3">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-claude-text-primary leading-relaxed mb-3 last:mb-0">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-claude-light">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-claude-text-secondary">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside mb-3 space-y-1 text-claude-text-primary ml-1">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside mb-3 space-y-1 text-claude-text-primary ml-1">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-claude-text-primary leading-relaxed">{children}</li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-3 border-claude-rust pl-4 my-3 text-claude-text-secondary italic bg-claude-dark/30 py-2 pr-3 rounded-r-lg">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-claude-rust hover:text-claude-rust-hover underline underline-offset-2 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-3 rounded-lg border border-claude-dark-border">
              <table className="w-full text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-claude-dark border-b border-claude-dark-border">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-2 text-left text-claude-text-secondary font-medium text-xs uppercase tracking-wider">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2 text-claude-text-primary border-t border-claude-dark-border">
              {children}
            </td>
          ),
          hr: () => <hr className="border-claude-dark-border my-4" />,
          code: ({ className, children, ...props }) => {
            const isBlock = className?.includes("language-");
            if (isBlock || (typeof children === "string" && children.includes("\n"))) {
              return <CodeBlock className={className}>{children}</CodeBlock>;
            }
            return (
              <code className="bg-claude-dark/80 text-claude-rust px-1.5 py-0.5 rounded text-sm font-mono border border-claude-dark-border">
                {children}
              </code>
            );
          },
          pre: ({ children }) => {
            // Unwrap pre > code structure — CodeBlock handles wrapping
            return <>{children}</>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
