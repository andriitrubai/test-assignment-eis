import { describe, expect, it } from "vitest";

import {
  isPreviewToken,
  toPagePreviewAuth,
  toPreviewClientIp,
  toPreviewCookie,
  toPreviewSession,
} from "./page-preview-session";

const now = Date.parse("2026-12-02T07:24:00.000Z");

const token = "eyJhbGciOiJIUzI1NiJ9.eyJpZCI6IjEifQ.c2lnbmF0dXJl";

const toFields = (fields: Record<string, string>) => new URLSearchParams(fields);

describe("isPreviewToken", () => {
  it("accepts a three-part base64url token", () => {
    expect(isPreviewToken(token)).toBe(true);
  });

  it.each([null, undefined, "", "a.b", "a.b.c.d", "a.b.c d", `${"a".repeat(4096)}.b.c`])("rejects %s", (value) => {
    expect(isPreviewToken(value)).toBe(false);
  });
});

describe("toPreviewSession", () => {
  it("reads the token and the expiry", () => {
    expect(toPreviewSession(toFields({ token, expiresAt: "2026-12-02T07:34:00.000Z" }), now)).toEqual({
      token,
      expiresAt: new Date("2026-12-02T07:34:00.000Z"),
    });
  });

  it("accepts an expiry within the clock skew", () => {
    expect(toPreviewSession(toFields({ token, expiresAt: "2026-12-02T07:35:00.000Z" }), now)).not.toBeNull();
  });

  it.each([
    ["no token", { expiresAt: "2026-12-02T07:34:00.000Z" }],
    ["a malformed token", { token: "not-a-jwt", expiresAt: "2026-12-02T07:34:00.000Z" }],
    ["no expiry", { token }],
    ["a malformed expiry", { token, expiresAt: "tomorrow" }],
    ["a non-UTC expiry", { token, expiresAt: "2026-12-02T09:34:00+02:00" }],
    ["an impossible date", { token, expiresAt: "2026-13-02T07:34:00.000Z" }],
    ["an expiry in the past", { token, expiresAt: "2026-12-02T07:23:59.000Z" }],
    ["an expiry of now", { token, expiresAt: "2026-12-02T07:24:00.000Z" }],
    ["an expiry beyond 10 minutes and the skew", { token, expiresAt: "2026-12-02T07:35:00.001Z" }],
  ])("rejects %s", (_, fields: Record<string, string>) => {
    expect(toPreviewSession(toFields(fields), now)).toBeNull();
  });
});

describe("toPreviewCookie", () => {
  const session = { token, expiresAt: new Date("2026-12-02T07:34:00.000Z") };

  it("scopes the cookie to the preview path and the token expiry", () => {
    expect(toPreviewCookie(session, false)).toBe(
      `eis-preview-token=${token}; Path=/api/preview; Expires=Wed, 02 Dec 2026 07:34:00 GMT; HttpOnly; SameSite=Lax`,
    );
  });

  it("makes the cookie secure and partitioned on https so the CMS can frame the preview", () => {
    expect(toPreviewCookie(session, true)).toBe(
      `eis-preview-token=${token}; Path=/api/preview; Expires=Wed, 02 Dec 2026 07:34:00 GMT; HttpOnly; Secure; SameSite=None; Partitioned`,
    );
  });
});

describe("toPreviewClientIp", () => {
  it("takes the first X-Forwarded-For entry", () => {
    expect(toPreviewClientIp("203.0.113.9, 10.0.0.2", "10.0.0.3")).toBe("203.0.113.9");
  });

  it("falls back to X-Real-IP", () => {
    expect(toPreviewClientIp(null, " 203.0.113.9 ")).toBe("203.0.113.9");
    expect(toPreviewClientIp(" ", "203.0.113.9")).toBe("203.0.113.9");
  });

  it("returns null without an address", () => {
    expect(toPreviewClientIp(null, null)).toBeNull();
  });
});

describe("toPagePreviewAuth", () => {
  it("builds the preview identity", () => {
    expect(toPagePreviewAuth(token, "203.0.113.9", " Browser/1.0 ")).toEqual({
      token,
      clientIp: "203.0.113.9",
      userAgent: "Browser/1.0",
    });
  });

  it.each([
    ["no token", undefined, "203.0.113.9", "Browser/1.0"],
    ["a malformed token", "abc", "203.0.113.9", "Browser/1.0"],
    ["no address", token, null, "Browser/1.0"],
    ["no user agent", token, "203.0.113.9", null],
    ["a blank user agent", token, "203.0.113.9", " "],
  ])("returns null for %s", (_, value, clientIp, userAgent) => {
    expect(toPagePreviewAuth(value, clientIp, userAgent)).toBeNull();
  });
});
