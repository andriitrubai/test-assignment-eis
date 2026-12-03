import { afterEach, describe, expect, it, vi } from "vitest";

import { serverEnv } from "./env.server";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("serverEnv", () => {
  it("reads a variable when the property is accessed", () => {
    vi.stubEnv("DIRECTUS_URL", "http://cms:8055");
    expect(serverEnv.directusUrl.origin).toBe("http://cms:8055");

    vi.stubEnv("DIRECTUS_URL", "http://other:8055");
    expect(serverEnv.directusUrl.origin).toBe("http://other:8055");
  });

  it("requires DIRECTUS_URL", () => {
    vi.stubEnv("DIRECTUS_URL", "");

    expect(() => serverEnv.directusUrl).toThrow("DIRECTUS_URL is required but not set");
  });

  it("requires WEB_PUBLIC_URL", () => {
    vi.stubEnv("WEB_PUBLIC_URL", "");

    expect(() => serverEnv.webPublicUrl).toThrow("WEB_PUBLIC_URL is required but not set");
  });

  it("rejects a malformed web URL", () => {
    vi.stubEnv("WEB_PUBLIC_URL", "localhost");

    expect(() => serverEnv.webPublicUrl).toThrow("WEB_PUBLIC_URL must be an absolute URL");
  });

  it("reads the public CMS URL", () => {
    vi.stubEnv("DIRECTUS_PUBLIC_URL", "http://localhost:8055");

    expect(serverEnv.directusPublicUrl.origin).toBe("http://localhost:8055");
  });

  it("requires DIRECTUS_PUBLIC_URL", () => {
    vi.stubEnv("DIRECTUS_PUBLIC_URL", "");

    expect(() => serverEnv.directusPublicUrl).toThrow("DIRECTUS_PUBLIC_URL is required but not set");
  });

  it("reads the website token", () => {
    vi.stubEnv("WEBSITE_TOKEN", " website-token ");

    expect(serverEnv.websiteToken).toBe("website-token");
  });

  it("requires the website token", () => {
    vi.stubEnv("WEBSITE_TOKEN", "");

    expect(() => serverEnv.websiteToken).toThrow("WEBSITE_TOKEN is required but not set");
  });

  it("requires the revalidation secret", () => {
    vi.stubEnv("REVALIDATE_SECRET", "");

    expect(() => serverEnv.revalidateSecret).toThrow("REVALIDATE_SECRET is required but not set");
  });

  it("reads the optional Turnstile site key", () => {
    vi.stubEnv("TURNSTILE_SITE_KEY", "");
    expect(serverEnv.turnstileSiteKey).toBeUndefined();

    vi.stubEnv("TURNSTILE_SITE_KEY", "site-key");
    expect(serverEnv.turnstileSiteKey).toBe("site-key");
  });
});
