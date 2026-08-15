// src/app/api/resume/download/route.ts
// ─────────────────────────────────────────────────────────────────────────────
// Resume download tracker + redirect.
//
// What it does:
//   1. Reads the current resume version from Upstash Redis
//   2. Atomically increments: alltime counter + current-version counter
//   3. 302-redirects the browser to /resume.pdf (transparent to user)
//
// Redis keys used:
//   resume:current_version        → "v1"  (string)
//   resume:alltime                → 49    (integer counter)
//   resume:v:{id}:count           → 42    (integer counter per version)
//
// If Upstash is not configured (local dev), tracking is skipped silently.
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import { redisGet, redisPipeline } from "@/lib/upstash";

export async function GET(req: NextRequest) {
  try {
    // Get or default the current version
    let version = await redisGet("resume:current_version");

    if (!version) {
      // First ever download — bootstrap version "v1"
      await redisPipeline([
        ["SET", "resume:current_version", "v1"],
        ["SET", "resume:v:v1:label", "Initial Version"],
        ["SET", "resume:v:v1:start", new Date().toISOString()],
        ["SET", "resume:v:v1:end", ""],
      ]);
      version = "v1";
    }

    // Atomically increment both counters
    await redisPipeline([
      ["INCR", "resume:alltime"],
      ["INCR", `resume:v:${version}:count`],
    ]);
  } catch (err) {
    // Never fail the download — tracking is best-effort
    console.error("[resume/download] Tracking error (non-blocking):", err);
  }

  // Redirect to the actual PDF file
  return NextResponse.redirect(new URL("/resume.pdf", req.url), 302);
}
