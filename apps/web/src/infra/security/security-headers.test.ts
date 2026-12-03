import { describe, expect, it } from "vitest";

import { buildContentSecurityPolicy, buildSecurityHeaders, denyFraming } from "./security-headers";

const production = { frameAncestors: denyFraming, development: false, upgradeInsecureRequests: true };

const headerValue = (headers: ReturnType<typeof buildSecurityHeaders>, key: string): string | undefined =>
  headers.find((header) => header.key === key)?.value;

describe("buildContentSecurityPolicy", () => {
  it("builds the production policy", () => {
    expect(buildContentSecurityPolicy(production)).toBe(
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "font-src 'self'",
        "connect-src 'self'",
        "frame-src 'self' https://challenges.cloudflare.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
        "upgrade-insecure-requests",
      ].join("; "),
    );
  });

  it("allows eval only in development", () => {
    expect(buildContentSecurityPolicy({ ...production, development: true })).toContain(
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com",
    );
    expect(buildContentSecurityPolicy(production)).not.toContain("'unsafe-eval'");
  });

  it("omits upgrade-insecure-requests when it is off", () => {
    expect(buildContentSecurityPolicy({ ...production, upgradeInsecureRequests: false })).not.toContain(
      "upgrade-insecure-requests",
    );
  });

  it("lists the allowed frame ancestors", () => {
    expect(
      buildContentSecurityPolicy({ ...production, frameAncestors: ["'self'", "https://cms.example.com"] }),
    ).toContain("frame-ancestors 'self' https://cms.example.com");
  });

  it("denies framing for an empty ancestor list", () => {
    expect(buildContentSecurityPolicy({ ...production, frameAncestors: [] })).toContain("frame-ancestors 'none'");
  });
});

describe("buildSecurityHeaders", () => {
  it("returns the hardening headers", () => {
    const headers = buildSecurityHeaders(production);

    expect(headerValue(headers, "Strict-Transport-Security")).toBe("max-age=63072000; includeSubDomains");
    expect(headerValue(headers, "X-Content-Type-Options")).toBe("nosniff");
    expect(headerValue(headers, "Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(headerValue(headers, "Permissions-Policy")).toBe(
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    );
  });

  it("sends X-Frame-Options only when framing is denied", () => {
    expect(headerValue(buildSecurityHeaders(production), "X-Frame-Options")).toBe("DENY");
    expect(
      headerValue(buildSecurityHeaders({ ...production, frameAncestors: ["'self'"] }), "X-Frame-Options"),
    ).toBeUndefined();
  });
});
