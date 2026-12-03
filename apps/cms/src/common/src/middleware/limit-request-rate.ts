import { HitRateLimitError } from "@directus/errors";
import type { NextFunction, Request, Response } from "express";

type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

type LimitRequestRateOptions = {
  limit: number;
  windowMs: number;
  key?: (req: Request) => string;
};

const clientAddress = (req: Request): string => req.ip?.trim() || "unknown";

const createRateLimiter = ({ limit, windowMs }: { limit: number; windowMs: number }) => {
  const hits = new Map<string, number[]>();

  return (key: string, now = Date.now()): RateLimitResult => {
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

export const limitRequestRate = ({ limit, windowMs, key = clientAddress }: LimitRequestRateOptions) => {
  const limiter = createRateLimiter({ limit, windowMs });

  return (req: Request, res: Response, next: NextFunction) => {
    const result = limiter(key(req));

    if (result.allowed) {
      next();
      return;
    }

    res.set("Retry-After", String(result.retryAfterSeconds));
    next(new HitRateLimitError({ limit, reset: new Date(Date.now() + result.retryAfterSeconds * 1000) }));
  };
};
