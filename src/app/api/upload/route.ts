import { NextRequest, NextResponse } from "next/server";
import { generateId } from "@/lib/dummy-data";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    // 1. Rate Limiting (5 uploads per minute)
    const ip = request.headers.get("x-forwarded-for") || "unknown-ip";
    const allowed = rateLimit(ip, { limit: 5, windowMs: 60 * 1000 });

    if (!allowed) {
      return NextResponse.json(
        { error: "Too many uploads. Please wait a minute." },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let fileName = "untitled-catalog.txt";
    let fileType: "pdf" | "text" = "text";

    // 2. Strict Input Validation
    if (contentType.includes("application/json")) {
      const body = await request.json();

      // Validate fileName
      if (typeof body.fileName !== "string" || body.fileName.length > 255) {
        return NextResponse.json(
          { error: "Invalid filename (must be string < 255 chars)" },
          { status: 400 }
        );
      }
      // Sanitize fileName (basic)
      fileName = body.fileName.replace(/[^a-zA-Z0-9.\-_]/g, ""); 

      // Validate fileType
      if (body.fileType !== "pdf" && body.fileType !== "text") {
        return NextResponse.json(
          { error: "Invalid file type (must be 'pdf' or 'text')" },
          { status: 400 }
        );
      }
      fileType = body.fileType;
    } else {
      // Simulate multipart upload (default fallback)
      fileName = `catalog-${Date.now()}.pdf`;
      fileType = "pdf";
    }

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 500));

    const document = {
      id: generateId(),
      name: fileName,
      type: fileType,
      size: fileType === "pdf" ? "1.2 MB" : "45 KB",
      uploadedAt: new Date().toISOString(),
      status: "processed" as const,
      chunks: Math.floor(Math.random() * 80) + 20,
    };

    return NextResponse.json({
      success: true,
      message: `${fileName} uploaded and indexed successfully`,
      document,
    });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
