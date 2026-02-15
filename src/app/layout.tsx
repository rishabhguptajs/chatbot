import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopAssist AI — Your Personal Shopping Helper",
  description:
    "An AI-powered shopping assistant that helps you find products, compare options, track orders, and get answers about your favorite store.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-claude-dark text-claude-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
