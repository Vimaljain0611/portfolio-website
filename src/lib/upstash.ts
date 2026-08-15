// src/lib/upstash.ts
// ─────────────────────────────────────────────────────────────────────────────
// Upstash Redis REST API helper — no SDK, just fetch.
// Works on Vercel serverless, Edge, and local dev.
//
// Required env vars:
//   UPSTASH_REDIS_REST_URL    — from upstash.com dashboard
//   UPSTASH_REDIS_REST_TOKEN  — from upstash.com dashboard
//
// If env vars are missing (local dev), all operations are silent no-ops.
// ─────────────────────────────────────────────────────────────────────────────

type RCmd = Array<string | number>;

function headers() {
  return {
    Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN ?? ""}`,
    "Content-Type": "application/json",
  };
}

function baseUrl() {
  return process.env.UPSTASH_REDIS_REST_URL ?? "";
}

function isConfigured() {
  return !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN;
}

/**
 * Run multiple Redis commands in a single HTTP round-trip.
 * Returns an array of results in the same order.
 */
export async function redisPipeline(commands: RCmd[]): Promise<unknown[]> {
  if (!isConfigured()) {
    console.warn("[upstash] Not configured — returning nulls.");
    return commands.map(() => null);
  }

  const res = await fetch(`${baseUrl()}/pipeline`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(commands),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`[upstash] pipeline error ${res.status}: ${text}`);
  }

  const results: { result: unknown; error?: string }[] = await res.json();
  return results.map((r) => r.result);
}

/**
 * Run a single Redis command.
 * e.g. redisCmd("GET", "my:key")
 */
export async function redisCmd(...args: RCmd): Promise<unknown> {
  const [results] = await redisPipeline([args]);
  return results;
}

// ─── Typed convenience wrappers ──────────────────────────────────────────────

export async function redisGet(key: string): Promise<string | null> {
  return (await redisCmd("GET", key)) as string | null;
}

export async function redisSet(key: string, value: string | number): Promise<void> {
  await redisCmd("SET", key, value);
}

export async function redisIncr(key: string): Promise<number> {
  return (await redisCmd("INCR", key)) as number;
}

export async function redisMGet(...keys: string[]): Promise<(string | null)[]> {
  return (await redisCmd("MGET", ...keys)) as (string | null)[];
}
