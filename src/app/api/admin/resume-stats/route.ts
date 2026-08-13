// src/app/api/admin/resume-stats/route.ts
// ─────────────────────────────────────────────────────────────────────────────
// HIDDEN admin route — returns versioned resume download statistics from Redis.
//
// Access:
//   GET /api/admin/resume-stats?secret=YOUR_ADMIN_SECRET
//
// Returns 404 on wrong/missing secret (hides route existence from scanners).
//
// Sample response:
//   {
//     "allTimeTotal": 49,
//     "currentVersion": "v2",
//     "versions": [
//       { "id": "v1", "label": "Initial Version",
//         "startedAt": "2026-08-13T...", "endedAt": "2026-09-01T...",
//         "downloads": 42, "isCurrent": false },
//       { "id": "v2", "label": "Updated Sep 2026",
//         "startedAt": "2026-09-01T...", "endedAt": null,
//         "downloads": 7, "isCurrent": true }
//     ],
//     "generatedAt": "..."
//   }
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import { redisGet, redisPipeline } from "@/lib/upstash";

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  const adminSecret = process.env.ADMIN_STATS_SECRET ?? "vimal-admin-resume-2024";

  // 404 (not 401) — hides route existence from scanners
  if (!secret || secret !== adminSecret) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    // Get config values in parallel
    const [currentVersion, allTimeStr, versionsRaw] = await redisPipeline([
      ["GET", "resume:current_version"],
      ["GET", "resume:alltime"],
      ["GET", "resume:versions"],           // JSON array of version IDs we store
    ]) as [string | null, string | null, string | null];

    const allTimeTotal = parseInt(allTimeStr ?? "0", 10) || 0;

    // Collect version IDs — stored as JSON array, fallback to currentVersion
    let versionIds: string[] = [];
    if (versionsRaw) {
      try { versionIds = JSON.parse(versionsRaw); } catch { /* ignore */ }
    }
    if (versionIds.length === 0 && currentVersion) {
      versionIds = [currentVersion];
    }

    // Fetch metadata for each version (label, start, end, count) in one pipeline

    // Use individual MGET per version
    const versionResults = await redisPipeline(
      versionIds.flatMap((id) => [
        ["GET", `resume:v:${id}:label`],
        ["GET", `resume:v:${id}:start`],
        ["GET", `resume:v:${id}:end`],
        ["GET", `resume:v:${id}:count`],
      ])
    ) as (string | null)[];

    const versions = versionIds.map((id, i) => {
      const base = i * 4;
      const endedAt = versionResults[base + 2] || null;
      return {
        id,
        label: versionResults[base + 0] ?? id,
        startedAt: versionResults[base + 1] ?? null,
        endedAt: endedAt === "" ? null : endedAt,
        downloads: parseInt(versionResults[base + 3] ?? "0", 10) || 0,
        isCurrent: id === currentVersion,
      };
    });

    return NextResponse.json({
      allTimeTotal,
      currentVersion: currentVersion ?? null,
      versions,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[admin/resume-stats] Error:", err);
    return NextResponse.json({ error: "Failed to fetch stats." }, { status: 500 });
  }
}
