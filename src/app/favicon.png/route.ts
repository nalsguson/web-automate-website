// Serves the real Web Automate favicon as BINARY PNG at /favicon.png.
// The favicon is the real WA mark from the logo on a pure black background
// (512x512). It cannot live in public/ as a binary file: snapshot pushes
// only carry UTF-8 text, so a deployed public PNG would be base64 text, not
// a real image. The base64 is embedded as text in src/lib/favicon.ts (valid
// UTF-8) and decoded here at request time, so the response is a real PNG.
import { NextResponse } from "next/server";
import { FAVICON_BASE64 } from "@/lib/favicon";

export const dynamic = "force-static";

export async function GET() {
  const bytes = Buffer.from(FAVICON_BASE64, "base64");
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
