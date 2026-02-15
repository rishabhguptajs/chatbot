import { NextRequest, NextResponse } from "next/server";
import { getDummyResponse } from "@/lib/dummy-data";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    // 1. Rate Limiting (10 requests per minute per IP)
    const ip = request.headers.get("x-forwarded-for") || "unknown-ip";
    const allowed = rateLimit(ip, { limit: 10, windowMs: 60 * 1000 });
    
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await request.json();
    let userMessage: string = body.message || "";

    // 2. Strict Input Validation
    if (typeof userMessage !== "string" || !userMessage.trim()) {
      return NextResponse.json(
        { error: "Message is required and must be text" },
        { status: 400 }
      );
    }

    // 3. Payload Protection (Clamp to 1000 chars)
    if (userMessage.length > 1000) {
      userMessage = userMessage.slice(0, 1000);
    }

    const { text, citations, products } = getDummyResponse();

    const encoder = new TextEncoder();
    const words = text.split(" ");

    const stream = new ReadableStream({
      async start(controller) {
        for (let i = 0; i < words.length; i++) {
          const chunk = JSON.stringify({
            content: words[i] + (i < words.length - 1 ? " " : ""),
            done: false,
          });
          controller.enqueue(encoder.encode(`data: ${chunk}\n\n`));

          const delay = Math.floor(Math.random() * 25) + 10;
          await new Promise((resolve) => setTimeout(resolve, delay));
        }

        const finalChunk = JSON.stringify({
          content: "",
          done: true,
          citations,
          products,
        });
        controller.enqueue(encoder.encode(`data: ${finalChunk}\n\n`));
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
