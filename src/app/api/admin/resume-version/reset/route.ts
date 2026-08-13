// src/app/api/admin/resume-version/reset/route.ts
// ─────────────────────────────────────────────────────────────────────────────
// Admin route — creates a new resume version bucket.
// Call this AFTER uploading a new resume.pdf to your hosting.
// All future downloads will be counted under the new version.
//
// Usage:
//   curl -X POST \
//     "https://your-domain.com/api/admin/resume-version/reset?secret=YOUR_SECRET" \
//     -H "Content-Type: application/json" \
//     -d '{"label": "Resume v2 — Sep 2026"}'
//
// Response:
//   { "ok": true, "previousVersion": "v1", "newVersion": "v2",
//     "label": "Resume v2 — Sep 2026", "allTimeTotal": 42 }
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import { redisGet, redisPipeline } from "@/lib/upstash";

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  const adminSecret = process.env.ADMIN_STATS_SECRET ?? "vimal-admin-resume-2024";

  if (!secret || secret !== adminSecret) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let label = "";
  try {
    const body = await req.json();
    label = body?.label ?? "";
  } catch {
    // label is optional
  }

  const now = new Date().toISOString();
  if (!label) {
    label = `Updated ${new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
    })}`;
  }

  try {
    const currentVersion = await redisGet("resume:current_version");
    const allTimeTotal = parseInt((await redisGet("resume:alltime")) ?? "0", 10) || 0;

    // Compute new version ID
    const currentNum = currentVersion
      ? parseInt(currentVersion.replace("v", ""), 10) || 1
      : 0;
    const newVersion = `v${currentNum + 1}`;

    // Build pipeline:
    // 1. Close out previous version (set end timestamp)
    // 2. Create new version metadata
    // 3. Update current_version pointer
    // 4. Append to versions list (stored as JSON)
    const existingVersionsRaw = await redisGet("resume:versions");
    let versionIds: string[] = [];
    try {
      if (existingVersionsRaw) versionIds = JSON.parse(existingVersionsRaw);
    } catch { /* ignore */ }

    if (currentVersion && !versionIds.includes(currentVersion)) {
      versionIds.push(currentVersion);
    }
    if (!versionIds.includes(newVersion)) {
      versionIds.push(newVersion);
    }

    const commands: Array<[string, ...Array<string | number>]> = [
      // Close previous version
      ...(currentVersion
        ? [["SET", `resume:v:${currentVersion}:end`, now] as [string, string, string]]
        : []),
      // New version metadata
      ["SET", "resume:current_version", newVersion],
      ["SET", `resume:v:${newVersion}:label`, label],
      ["SET", `resume:v:${newVersion}:start`, now],
      ["SET", `resume:v:${newVersion}:end`, ""],
      ["SET", `resume:v:${newVersion}:count`, "0"],
      // Update versions index
      ["SET", "resume:versions", JSON.stringify(versionIds)],
    ];

    await redisPipeline(commands);

    return NextResponse.json({
      ok: true,
      previousVersion: currentVersion ?? null,
      newVersion,
      label,
      allTimeTotal,
    });
  } catch (err) {
    console.error("[admin/resume-version/reset] Error:", err);
    return NextResponse.json({ error: "Failed to reset version." }, { status: 500 });
  }
}
