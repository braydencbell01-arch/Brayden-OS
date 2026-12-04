import { sql } from "./db";

/**
 * Client IP from host-trusted proxy headers.
 * Prefer X-Real-IP (usually set by the edge). For X-Forwarded-For, use the
 * right-most hop so a client cannot mint fresh budgets by spoofing the
 * left-most value when the edge fails to strip inbound XFF.
 */
export function trustedClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const last = hops[hops.length - 1];
    if (last) return last;
  }
  return "unknown";
}

export function clientKey(request: Request, scope: string): string {
  return `${scope}:${trustedClientIp(request)}`;
}

/**
 * Shared fixed-window limiter backed by Postgres/PGlite so every instance
 * enforces the same budget for a trusted client IP + scope.
 */
export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ ok: true } | { ok: false; retryAfterSec: number }> {
  const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
  const rows = await sql<{ hit_count: number; reset_at: string }>(
    `insert into rate_limits (bucket_key, hit_count, reset_at)
     values ($1, 1, now() + make_interval(secs => $2))
     on conflict (bucket_key) do update set
       hit_count = case
         when rate_limits.reset_at <= now() then 1
         else rate_limits.hit_count + 1
       end,
       reset_at = case
         when rate_limits.reset_at <= now()
           then now() + make_interval(secs => $2)
         else rate_limits.reset_at
       end
     returning hit_count, reset_at`,
    [key, windowSec],
  );

  const row = rows[0];
  if (!row) return { ok: true };

  if (Number(row.hit_count) > limit) {
    const resetMs = new Date(row.reset_at).getTime();
    const retryAfterSec = Math.max(
      1,
      Math.ceil((resetMs - Date.now()) / 1000) || windowSec,
    );
    return { ok: false, retryAfterSec };
  }
  return { ok: true };
}

export async function limited(
  request: Request,
  scope: string,
  limit: number,
  windowMs: number,
) {
  return rateLimit(clientKey(request, scope), limit, windowMs);
}
