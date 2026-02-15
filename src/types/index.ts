export interface Citation {
  fileName: string;
  location: string;
  snippet?: string;
}

export interface ProductCard {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  products?: ProductCard[];
  isStreaming?: boolean;
  timestamp: Date;
}

export interface UploadedDocument {
  id: string;
  name: string;
  type: "pdf" | "text";
  size: string;
  uploadedAt: Date;
  status: "processed" | "processing" | "failed";
  chunks?: number;
}

export interface StreamChunk {
  content: string;
  done: boolean;
  citations?: Citation[];
  products?: ProductCard[];
}
