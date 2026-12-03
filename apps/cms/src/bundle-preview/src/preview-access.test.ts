import { describe, expect, it } from "vitest";

import { hashPreviewToken, normalizeIp, normalizeUserAgent, readPassedIdentity } from "./preview-access";

describe("normalizeIp", () => {
  it("keeps a public address and unwraps an IPv4-mapped IPv6 address", () => {
    expect(normalizeIp(" 203.0.113.8 ")).toBe("203.0.113.8");
    expect(normalizeIp("::ffff:203.0.113.8")).toBe("203.0.113.8");
    expect(normalizeIp("not-an-ip")).toBeNull();
  });
});

describe("normalizeUserAgent", () => {
  it("trims the value and keeps the first 1024 characters", () => {
    expect(normalizeUserAgent("  Browser  ")).toBe("Browser");
    expect(normalizeUserAgent("a".repeat(1100))).toHaveLength(1024);
  });
});

describe("readPassedIdentity", () => {
  it("accepts only a passed IP and user agent", () => {
    expect(readPassedIdentity("::ffff:203.0.113.9", " Mozilla/5.0 ")).toEqual({
      ip: "203.0.113.9",
      userAgent: "Mozilla/5.0",
    });
    expect(readPassedIdentity(undefined, "Mozilla/5.0")).toBeNull();
    expect(readPassedIdentity("203.0.113.9", " ")).toBeNull();
  });
});

describe("hashPreviewToken", () => {
  it("returns the sha256 hex of the token", () => {
    expect(hashPreviewToken("preview-token")).toBe("76dac3d27654e6d336c99ebb4e0f1bfe83c20accfb3775aed15bfd94fe1bf8b2");
  });
});
