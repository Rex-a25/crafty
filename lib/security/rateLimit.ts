interface RateLimitRecord {
  timestamps: number[];
}

const rateLimitMap = new Map<string, RateLimitRecord>();

const WINDOW_MS = 60000; // 1 minute
const MAX_REQUESTS = 5;  // 5 requests per minute

/**
 * Checks if a request from an IP should be rate limited.
 * Returns true if rate limited, false otherwise.
 */
export function isRateLimited(ip: string): boolean {
  if (!ip) return false;

  const now = Date.now();
  const record = rateLimitMap.get(ip) || { timestamps: [] };

  // Filter out timestamps outside the current window
  const validTimestamps = record.timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS) {
    return true;
  }

  // Record this request
  validTimestamps.push(now);
  rateLimitMap.set(ip, { timestamps: validTimestamps });

  // Clean up cache occasionally (simple cleanup mechanism)
  if (rateLimitMap.size > 1000) {
    for (const [key, val] of rateLimitMap.entries()) {
      const active = val.timestamps.filter((ts) => now - ts < WINDOW_MS);
      if (active.length === 0) {
        rateLimitMap.delete(key);
      } else {
        rateLimitMap.set(key, { timestamps: active });
      }
    }
  }

  return false;
}
