const buckets = new Map<string, { count: number; ts: number }>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const entry = buckets.get(key);
  if (!entry || now - entry.ts > windowMs) {
    buckets.set(key, { count: 1, ts: now });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1; return true;
}
