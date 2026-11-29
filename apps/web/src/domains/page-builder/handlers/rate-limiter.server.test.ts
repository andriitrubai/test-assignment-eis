import { describe, expect, it } from "vitest";

import { createRateLimiter } from "./rate-limiter.server";

describe("createRateLimiter", () => {
  it("allows the limit per key and blocks the next request until the window passes", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 60_000 });

    expect(limiter("a", 0)).toEqual({ allowed: true });
    expect(limiter("a", 10_000)).toEqual({ allowed: true });
    expect(limiter("a", 20_000)).toEqual({ allowed: false, retryAfterSeconds: 40 });
    expect(limiter("b", 20_000)).toEqual({ allowed: true });
    expect(limiter("a", 60_001)).toEqual({ allowed: true });
    expect(limiter("a", 60_002)).toEqual({ allowed: false, retryAfterSeconds: 10 });
  });

  it("does not count blocked requests", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1_000 });

    expect(limiter("a", 0)).toEqual({ allowed: true });
    expect(limiter("a", 500)).toEqual({ allowed: false, retryAfterSeconds: 1 });
    expect(limiter("a", 1_001)).toEqual({ allowed: true });
  });
});
