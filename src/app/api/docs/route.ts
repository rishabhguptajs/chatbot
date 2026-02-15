import { NextRequest, NextResponse } from "next/server";
import { DUMMY_DOCUMENTS } from "@/lib/dummy-data";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
  try {
    // 1. Rate Limiting (30 requests per minute)
    const ip = request.headers.get("x-forwarded-for") || "unknown-ip";
    const allowed = rateLimit(ip, { limit: 30, windowMs: 60 * 1000 });

    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute." },
        { status: 429 }
      );
    }

    return NextResponse.json({
      documents: DUMMY_DOCUMENTS.map((doc) => ({
        id: doc.id,
        name: doc.name,
        type: doc.type,
        size: doc.size,
        uploadedAt: doc.uploadedAt.toISOString(),
        status: doc.status,
        chunks: doc.chunks,
      })),
      total: DUMMY_DOCUMENTS.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch documents" },
      { status: 500 }
    );
  }
}
