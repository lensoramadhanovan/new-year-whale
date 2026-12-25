/**
 * Rate limiter in-memory sederhana per IP (untuk single instance / dev).
 * Di produksi multi-region serverless, pertimbangkan Upstash Redis Ratelimit.
 */
const buckets = new Map<string, number[]>();

const WINDOW_MS = 60_000; // 1 menit
const MAX_REQUESTS = 3; // maks 3 wish per menit per IP

export function checkRateLimit(identifier: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const timestamps = (buckets.get(identifier) ?? []).filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  buckets.set(identifier, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}
