<div align="center">

# 🛍️ ShopAssist AI

### Your Intelligent E-Commerce Shopping Assistant

A production-ready, fully interactive AI chatbot demo built for e-commerce businesses.
Upload your product catalogs, and let AI help your customers find exactly what they need.

[![Next.js](https://img.shields.io/badge/Next.js_14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

**[Live Demo](#quick-start) · [Features](#-what-it-does) · [For Businesses](#-why-your-business-needs-this) · [Customization](#-make-it-yours) · [Architecture](#-project-architecture)**

</div>

---

## 📖 What is this?

**ShopAssist AI** is a ready-to-deploy AI shopping assistant that sits on your website and helps customers:

- 🔍 **Find products** — "Show me running shoes under ₹15,000"
- ⚖️ **Compare options** — "Which phone is better — Samsung S24 or iPhone 15?"
- 📦 **Track orders** — "Where's my order #12345?"
- 🔄 **Understand policies** — "What's your return policy for electronics?"
- 💰 **Discover deals** — "Any discounts on headphones this week?"

It works by reading your uploaded product catalogs, pricing sheets, and policy documents — then answering customer questions using that knowledge, with source citations so customers trust the answers.

> **This is a fully working demo with simulated AI responses.** Connect your own AI backend (OpenAI, Anthropic, etc.) to make it live.

---

## 🚀 Quick Start

Get running in under 2 minutes. No API keys or environment variables needed.

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd chatbot

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser. That's it.

| Command         | What it does                          |
|-----------------|---------------------------------------|
| `npm run dev`   | Start development server (port 3000)  |
| `npm run build` | Create optimized production build     |
| `npm start`     | Run production server                 |
| `npm run lint`  | Check code quality                    |

---

## ✨ What It Does

### 💬 Smart Chat Interface

Your customers get a modern, friendly chat experience — like talking to a knowledgeable store associate.

- **Real-time streaming responses** — Text appears word-by-word, just like ChatGPT
- **Rich formatting** — Bold, lists, tables, code blocks all render beautifully
- **Product cards** — Relevant products appear as visual cards with images, prices, ratings, and "Add to Cart" buttons
- **Source citations** — Every answer shows which documents it came from, building customer trust
- **Suggested questions** — New users see helpful prompts to get started immediately

### 🛒 Product Recommendations

After every response, relevant product cards appear with:

- Product image and name
- Star ratings and review counts
- Current price with strikethrough original price (for deals)
- Badges like "Bestseller", "28% Off", "Top Rated"
- Wishlist (heart) and "Add to Cart" buttons

### 📋 Admin Panel

A clean dashboard where your team manages the knowledge base:

- **Upload product catalogs** — Drag & drop PDF, TXT, CSV, or XLSX files
- **Paste raw text** — Copy-paste product data, FAQs, or policies directly
- **Document management** — See all uploaded files with processing status
- **Stats at a glance** — Total documents, indexed entries, processing status

### 🔒 Built-In Security

- **Rate limiting** on all API endpoints (prevents abuse/spam)
- **Input sanitization** (message length caps, filename cleaning)
- **File type validation** (only accepted formats)
- Safe for public-facing deployment

---

## 💼 Why Your Business Needs This

<table>
<tr>
<td width="50%">

### ❌ Without ShopAssist AI

- Customers leave because they can't find products
- Support team overwhelmed with repetitive questions
- "What's your return policy?" asked 200 times/day
- Customers don't know about active deals
- High bounce rate on product pages

</td>
<td width="50%">

### ✅ With ShopAssist AI

- Customers find exactly what they need in seconds
- 60-80% of common queries handled automatically
- Instant answers for policies, shipping, sizing
- AI proactively suggests relevant deals & products
- Higher engagement, more conversions

</td>
</tr>
</table>

### Real-World Use Cases

| Industry | How it helps |
|----------|-------------|
| **Fashion & Apparel** | "Find me a blue dress under ₹3,000 for a wedding" — suggests products with sizing tips |
| **Electronics** | "Compare these two laptops" — shows spec table with pros/cons |
| **Grocery & FMCG** | "What's gluten-free in your bakery section?" — filters from catalog |
| **Furniture** | "I need a sofa for a small living room" — recommends with dimensions |
| **Pharmacy** | "Do you have sugar-free alternatives?" — finds products with policy info |

---

## 🎨 Make It Yours

This demo is designed to be **easily customizable** for any brand or business.

### Change the Branding

Update the header in `src/components/Header.tsx`:

```tsx
// Change the brand name and tagline
<h1>Your Brand Name</h1>
<p>Your tagline here</p>
```

### Change the Color Theme

Edit `tailwind.config.js` — swap the rust/orange accent with your brand color:

```js
claude: {
  rust: "#C15F3C",        // ← Change this to your brand color
  "rust-hover": "#D4724F", // ← Slightly lighter version
  "rust-dark": "#A04E30",  // ← Slightly darker version
  // ... rest of the theme
}
```

**Example brand colors:**

| Brand Style | Primary | Hover | Dark |
|-------------|---------|-------|------|
| Ocean Blue | `#2563EB` | `#3B82F6` | `#1D4ED8` |
| Forest Green | `#059669` | `#10B981` | `#047857` |
| Royal Purple | `#7C3AED` | `#8B5CF6` | `#6D28D9` |
| Hot Pink | `#DB2777` | `#EC4899` | `#BE185D` |

### Connect Real AI

Replace the dummy data in `src/lib/dummy-data.ts` with calls to your AI provider:

- **OpenAI** (GPT-4) — Replace `getDummyResponse()` with OpenAI API calls
- **Anthropic** (Claude) — Use the Anthropic SDK for streaming responses
- **Custom LLM** — Point to your own model endpoint

### Connect Real Products

Replace the dummy product data with your actual product API:

```tsx
// In src/lib/dummy-data.ts, replace DUMMY_PRODUCT_SETS
// with a fetch call to your product catalog API
const products = await fetch('/api/your-product-endpoint');
```

---

## 🗂 Project Architecture

```
chatbot/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout & metadata
│   │   ├── page.tsx                  # Chat page (main UI)
│   │   ├── globals.css               # Global styles & Tailwind
│   │   ├── admin/
│   │   │   └── page.tsx              # Admin dashboard
│   │   └── api/
│   │       ├── chat/route.ts         # Chat endpoint (SSE streaming)
│   │       ├── docs/route.ts         # Document list endpoint
│   │       └── upload/route.ts       # File upload endpoint
│   │
│   ├── components/                   # Reusable UI components
│   │   ├── Header.tsx                # Top navigation bar
│   │   ├── ChatInput.tsx             # Message input with send button
│   │   ├── MessageList.tsx           # Scrollable message feed
│   │   ├── MessageBubble.tsx         # Individual message (user/bot)
│   │   ├── MarkdownRenderer.tsx      # Rich text & code rendering
│   │   ├── ProductCarousel.tsx       # Scrollable product cards
│   │   ├── CitationsList.tsx         # Source document references
│   │   ├── StreamingIndicator.tsx    # Typing animation dots
│   │   └── admin/
│   │       ├── FileUploadTab.tsx     # Drag-and-drop file upload
│   │       ├── TextInputTab.tsx      # Raw text paste input
│   │       └── DocumentList.tsx      # Uploaded documents list
│   │
│   ├── lib/                          # Business logic & utilities
│   │   ├── dummy-data.ts             # Sample products, responses, docs
│   │   ├── stream.ts                 # Streaming simulation engine
│   │   └── rate-limit.ts             # API rate limiting
│   │
│   └── types/
│       └── index.ts                  # TypeScript type definitions
│
├── tailwind.config.js                # Theme colors & design tokens
├── tsconfig.json                     # TypeScript configuration
├── next.config.js                    # Next.js configuration
├── postcss.config.js                 # PostCSS plugins
├── package.json                      # Dependencies & scripts
└── .gitignore                        # Ignored files
```

### Pages & Routes

| Route | Type | Purpose |
|-------|------|---------|
| `/` | Page | Main chat interface for customers |
| `/admin` | Page | Knowledge base management panel |
| `/api/chat` | API (POST) | Streaming chat responses |
| `/api/docs` | API (GET) | List uploaded documents |
| `/api/upload` | API (POST) | Handle file uploads |

---

## 🔒 Security Features

This application includes security measures suitable for public deployment:

| Protection | Details |
|-----------|---------|
| **Rate Limiting** | Chat: 10 req/min, Upload: 5 req/min, Docs: 30 req/min per IP |
| **Input Validation** | Messages capped at 1,000 characters |
| **Filename Sanitization** | Special characters stripped to prevent path traversal |
| **File Type Enforcement** | Only `pdf` and `text` types accepted |
| **Memory Cleanup** | Rate limit trackers auto-purge every 5 minutes |
| **Error Handling** | All endpoints wrapped in try/catch with safe error responses |

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | React framework with App Router & API routes |
| **TypeScript** | Type safety across the entire codebase |
| **Tailwind CSS** | Utility-first styling with custom theme |
| **React Markdown** | Rich text rendering (tables, lists, code) |
| **Lucide React** | Clean, consistent icon set |
| **SSE Streaming** | Real-time word-by-word response delivery |

---

## 📦 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Any Node.js Host

```bash
npm run build
npm start
# → Runs on port 3000
```

---

<div align="center">

### Built for businesses that want AI to work for their customers.

This is a **demo & starting point** — not a finished product.
Take it, customize it, connect your data, and ship it.

**Questions? Need help customizing?** Open an issue or reach out.

---

*Made with ☕ and attention to detail.*

</div>
