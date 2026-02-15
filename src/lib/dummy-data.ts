import type { Citation, UploadedDocument, ProductCard } from "@/types";

export const DUMMY_PRODUCT_SETS: ProductCard[][] = [
  [
    {
      id: "p1",
      name: "Nike Air Max 270",
      price: "₹12,999",
      originalPrice: "₹15,995",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=Nike+Air",
      rating: 4.5,
      reviews: 2847,
      badge: "Bestseller",
    },
    {
      id: "p2",
      name: "Adidas Ultraboost 23",
      price: "₹14,499",
      originalPrice: "₹19,999",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=Ultraboost",
      rating: 4.7,
      reviews: 1923,
      badge: "28% Off",
    },
    {
      id: "p3",
      name: "Puma RS-X Reinvention",
      price: "₹7,999",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=Puma+RSX",
      rating: 4.2,
      reviews: 856,
    },
  ],
  [
    {
      id: "p4",
      name: 'Samsung Galaxy S24 Ultra',
      price: "₹1,29,999",
      originalPrice: "₹1,39,999",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=Galaxy+S24",
      rating: 4.6,
      reviews: 5621,
      badge: "Top Rated",
    },
    {
      id: "p5",
      name: "iPhone 15 Pro Max 256GB",
      price: "₹1,59,900",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=iPhone+15",
      rating: 4.8,
      reviews: 8934,
      badge: "Premium",
    },
    {
      id: "p6",
      name: "OnePlus 12 16GB/512GB",
      price: "₹69,999",
      originalPrice: "₹74,999",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=OnePlus+12",
      rating: 4.4,
      reviews: 3102,
    },
  ],
  [
    {
      id: "p7",
      name: "Sony WH-1000XM5",
      price: "₹24,990",
      originalPrice: "₹29,990",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=Sony+XM5",
      rating: 4.7,
      reviews: 4521,
      badge: "Editor's Choice",
    },
    {
      id: "p8",
      name: "Apple AirPods Pro 2",
      price: "₹24,900",
      image: "https://placehold.co/200x200/1E1E1C/C15F3C?text=AirPods",
      rating: 4.6,
      reviews: 7823,
    },
  ],
];

export const DUMMY_CITATIONS: Citation[][] = [
  [
    { fileName: "product-catalog-2025.pdf", location: "page 14", snippet: "Nike Air Max 270 features React foam cushioning..." },
    { fileName: "customer-reviews.pdf", location: "page 42", snippet: "Rated 4.5/5 across 2800+ verified purchases..." },
    { fileName: "sizing-guide.txt", location: "line 23", snippet: "Nike runs slightly narrow — order half size up..." },
  ],
  [
    { fileName: "electronics-specs.pdf", location: "page 8", snippet: "Galaxy S24 Ultra features 200MP camera sensor..." },
    { fileName: "comparison-chart.pdf", location: "page 3", snippet: "Battery life comparison across flagship phones 2024-25..." },
  ],
  [
    { fileName: "return-policy.pdf", location: "page 1", snippet: "30-day hassle-free returns on all electronics..." },
    { fileName: "warranty-terms.pdf", location: "page 5", snippet: "1-year manufacturer warranty included with all products..." },
    { fileName: "shipping-info.txt", location: "line 12", snippet: "Free delivery on orders above ₹499. Express delivery available..." },
    { fileName: "offers-catalog.pdf", location: "page 2", snippet: "Use code SAVE10 for additional 10% off on first order..." },
  ],
];

export const DUMMY_RESPONSES: string[] = [
  `Great choice looking at sneakers! Here are my top recommendations based on what's popular and well-reviewed right now:

## 🏆 Top Picks for You

Based on our catalog and **2,800+ customer reviews**, here's what I'd suggest:

### Best Overall: Nike Air Max 270
- **React foam cushioning** for all-day comfort
- Breathable mesh upper
- Great for casual wear and light workouts
- Runs slightly narrow — consider ordering **half size up**

### Best Value: Puma RS-X
- Chunky retro design that's trending right now
- Excellent cushioning at a lower price point
- Available in **12 colorways**

### Premium Pick: Adidas Ultraboost 23
- Currently **28% off** — best price in 3 months
- Primeknit+ upper adapts to your foot shape
- Continental™ rubber outsole for grip

> 💡 **Tip:** All sneakers come with free 30-day returns, so you can try them risk-free!

Want me to help with sizing, compare any two, or check delivery dates?`,

  `Here's a detailed comparison to help you decide:

## 📱 Flagship Phone Comparison 2025

I've pulled specs and reviews from our catalog to give you a clear picture:

| Feature | Galaxy S24 Ultra | iPhone 15 Pro Max | OnePlus 12 |
|---------|-----------------|-------------------|------------|
| Display | 6.8" QHD+ AMOLED | 6.7" OLED | 6.82" QHD+ AMOLED |
| Camera | 200MP main | 48MP main | 50MP main |
| Battery | 5000 mAh | 4441 mAh | 5400 mAh |
| RAM | 12 GB | 8 GB | 16 GB |
| Rating | ⭐ 4.6 | ⭐ 4.8 | ⭐ 4.4 |

### My Recommendation

If **camera quality** is your priority → **iPhone 15 Pro Max**
If you want the **best value** for money → **OnePlus 12**
If you need the **S Pen + AI features** → **Galaxy S24 Ultra**

### 💰 Current Deals

- Galaxy S24 Ultra is **₹10,000 off** right now
- OnePlus 12 has a **bank offer**: extra ₹5,000 off with HDFC cards
- All phones include **free screen protector** with code \`PROTECT25\`

Want me to check EMI options or compare anything specific?`,

  `Absolutely, let me help you find the perfect headphones! 🎧

## What I'd Recommend

Based on what our customers love and the **4,500+ reviews** in our database:

### For Noise Cancellation: Sony WH-1000XM5
- Industry-leading ANC with **8 microphones**
- 30-hour battery life
- Currently **₹5,000 off** — lowest price this quarter!
- Folds flat for travel (new design vs XM4)

### For Apple Users: AirPods Pro 2
- Seamless integration with iPhone/Mac
- Adaptive Transparency mode
- USB-C charging (finally!)
- **Spatial Audio** with head tracking

### Quick Decision Guide

\`\`\`
Need best ANC?          → Sony WH-1000XM5
Deep in Apple ecosystem? → AirPods Pro 2
On a budget?            → Check out Sony WF-C700N (₹7,990)
Want over-ear comfort?   → Sony WH-1000XM5
Want true wireless?      → AirPods Pro 2
\`\`\`

### 🚚 Shipping & Returns
- **Free delivery** on both (ships within 24 hours)
- **30-day returns** no questions asked
- **1-year warranty** included + optional extended warranty

> Use code **AUDIO15** for an extra 15% off headphones this week!

Shall I add anything to your cart, or want me to compare prices across colors?`,
];

export const DUMMY_DOCUMENTS: UploadedDocument[] = [
  {
    id: "doc-1",
    name: "product-catalog-2025.pdf",
    type: "pdf",
    size: "8.4 MB",
    uploadedAt: new Date("2025-01-15T10:30:00"),
    status: "processed",
    chunks: 342,
  },
  {
    id: "doc-2",
    name: "customer-reviews.pdf",
    type: "pdf",
    size: "12.1 MB",
    uploadedAt: new Date("2025-01-14T14:20:00"),
    status: "processed",
    chunks: 521,
  },
  {
    id: "doc-3",
    name: "pricing-and-offers.txt",
    type: "text",
    size: "256 KB",
    uploadedAt: new Date("2025-01-13T09:15:00"),
    status: "processed",
    chunks: 48,
  },
  {
    id: "doc-4",
    name: "return-policy.pdf",
    type: "pdf",
    size: "1.2 MB",
    uploadedAt: new Date("2025-01-12T16:45:00"),
    status: "processed",
    chunks: 28,
  },
  {
    id: "doc-5",
    name: "shipping-zones-2025.pdf",
    type: "pdf",
    size: "890 KB",
    uploadedAt: new Date("2025-01-10T11:00:00"),
    status: "processing",
    chunks: undefined,
  },
];

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function getDummyResponse(): {
  text: string;
  citations: Citation[];
  products: ProductCard[];
} {
  const responseIndex = Math.floor(Math.random() * DUMMY_RESPONSES.length);
  const citationIndex = Math.floor(Math.random() * DUMMY_CITATIONS.length);
  const productIndex = Math.floor(Math.random() * DUMMY_PRODUCT_SETS.length);
  return {
    text: DUMMY_RESPONSES[responseIndex],
    citations: DUMMY_CITATIONS[citationIndex],
    products: DUMMY_PRODUCT_SETS[productIndex],
  };
}
