// Serves the same real favicon PNG bytes at the conventional /favicon.ico
// path (browsers request it by default). The bytes are the genuine PNG from
// src/lib/favicon.ts — browsers sniff the PNG content and display it fine.
// Same short cache as /favicon.png so a stale copy can never linger.
import { NextResponse } from "next/server";
import { FAVICON_BASE64 } from "@/lib/favicon";

export const dynamic = "force-static";

export async function GET() {
  const bytes = Buffer.from(FAVICON_BASE64, "base64");
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "image/x-icon",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
