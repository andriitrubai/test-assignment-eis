import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createPagePreviewHandler, pagePreviewBodyLimit } from "./page-preview.handler.server";

const now = Date.parse("2026-12-02T07:24:00.000Z");

const token = "eyJhbGciOiJIUzI1NiJ9.eyJpZCI6IjEifQ.c2lnbmF0dXJl";

const validBody = `token=${token}&expiresAt=2026-12-02T07%3A34%3A00.000Z`;

const formHeaders = {
  origin: "http://localhost:8055",
  "content-type": "application/x-www-form-urlencoded",
};

const toRequest = (body: string, headers: Record<string, string> = formHeaders): Request => {
  return new Request("http://localhost:3000/api/preview/pages/12", { method: "POST", body, headers });
};

const handle = createPagePreviewHandler(() => now);

beforeEach(() => {
  vi.stubEnv("DIRECTUS_PUBLIC_URL", "http://localhost:8055");
  vi.stubEnv("WEB_PUBLIC_URL", "http://localhost:3000");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("acceptPagePreview", () => {
  it("stores the token in a cookie and redirects to the preview page", async () => {
    const response = await handle(toRequest(validBody), "12");

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("http://localhost:3000/api/preview/pages/12");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(response.headers.get("set-cookie")).toBe(
      `eis-preview-token=${token}; Path=/api/preview; Expires=Wed, 02 Dec 2026 07:34:00 GMT; HttpOnly; SameSite=Lax`,
    );
  });

  it("sets a secure cookie when the website runs on https", async () => {
    vi.stubEnv("WEB_PUBLIC_URL", "https://www.example.ee");

    const response = await handle(toRequest(validBody), "12");

    expect(response.headers.get("location")).toBe("https://www.example.ee/api/preview/pages/12");
    expect(response.headers.get("set-cookie")).toContain("; Secure; SameSite=None; Partitioned");
  });

  it("accepts a form content type with a charset", async () => {
    const response = await handle(
      toRequest(validBody, { ...formHeaders, "content-type": "application/x-www-form-urlencoded; charset=UTF-8" }),
      "12",
    );

    expect(response.status).toBe(303);
  });

  it.each(["0", "abc", "12/en", "1".repeat(17)])("answers 404 for the page id %s", async (id) => {
    const response = await handle(toRequest(validBody), id);

    expect(response.status).toBe(404);
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it.each([
    ["no origin", { "content-type": "application/x-www-form-urlencoded" }],
    ["another origin", { ...formHeaders, origin: "https://attacker.example" }],
    ["the website origin", { ...formHeaders, origin: "http://localhost:3000" }],
    ["a null origin", { ...formHeaders, origin: "null" }],
  ])("answers 403 for %s", async (_, headers: Record<string, string>) => {
    const response = await handle(toRequest(validBody, headers), "12");

    expect(response.status).toBe(403);
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it.each(["application/json", "multipart/form-data; boundary=x", "text/plain"])(
    "answers 415 for %s",
    async (contentType) => {
      const response = await handle(toRequest(validBody, { ...formHeaders, "content-type": contentType }), "12");

      expect(response.status).toBe(415);
    },
  );

  it("answers 413 for a body over the limit", async () => {
    const response = await handle(toRequest(`${validBody}&pad=${"a".repeat(pagePreviewBodyLimit)}`), "12");

    expect(response.status).toBe(413);
  });

  it.each([
    ["no token", "expiresAt=2026-12-02T07%3A34%3A00.000Z"],
    ["a malformed token", "token=abc&expiresAt=2026-12-02T07%3A34%3A00.000Z"],
    ["an expired token", `token=${token}&expiresAt=2026-12-02T07%3A20%3A00.000Z`],
    ["an expiry too far ahead", `token=${token}&expiresAt=2026-12-02T08%3A34%3A00.000Z`],
  ])("answers 400 for %s", async (_, body) => {
    const response = await handle(toRequest(body), "12");

    expect(response.status).toBe(400);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("set-cookie")).toBeNull();
  });
});
