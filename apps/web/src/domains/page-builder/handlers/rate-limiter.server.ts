import "server-only";

export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

export type RateLimiter = (key: string, now?: number) => RateLimitResult;

export const createRateLimiter = ({ limit, windowMs }: { limit: number; windowMs: number }): RateLimiter => {
  const hits = new Map<string, number[]>();

  return (key, now = Date.now()) => {
    const windowStart = now - windowMs;

    for (const [storedKey, times] of hits) {
      if ((times.at(-1) ?? 0) <= windowStart) hits.delete(storedKey);
    }

    const recent = (hits.get(key) ?? []).filter((time) => time > windowStart);

    if (recent.length >= limit) {
      hits.set(key, recent);

      const oldest = recent[0] ?? now;

      return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
    }

    recent.push(now);
    hits.set(key, recent);

    return { allowed: true };
  };
};
