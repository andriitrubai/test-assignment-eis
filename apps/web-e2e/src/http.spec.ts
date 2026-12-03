import { expect, test } from "@playwright/test";

import { message } from "./support/messages";
import { readSitemap } from "./support/sitemap";

import type { APIRequestContext } from "@playwright/test";

const contactMinElapsedMs = 3_000;
const contactBodyLimit = 20_480;
const graphqlBodyLimit = 64 * 1024;

let clientCounter = 0;

const postContact = (request: APIRequestContext, data: unknown) => {
  clientCounter += 1;

  return request.post("/api/contact", {
    headers: { "x-forwarded-for": `198.51.100.${String(clientCounter)}`, "content-type": "application/json" },
    data: typeof data === "string" ? data : JSON.stringify(data),
  });
};

const missingPaths = { et: "/olematu-leht-e2e", en: "/en/missing-page-e2e" } as const;

test.describe("routing", () => {
  for (const locale of ["et", "en"] as const) {
    test(`an unknown ${locale} path answers 404 with the not-found page`, async ({ page }) => {
      const response = await page.goto(missingPaths[locale]);

      expect(response?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(message(locale, "app", "notFound.title"));
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    });
  }

  test("an explicit default locale prefix redirects to the unprefixed path", async ({ request }) => {
    const target = (await readSitemap(request)).find((item) => item.locale === "et" && item.path !== "/");

    expect(target, "an Estonian sitemap page besides the home page").toBeDefined();

    const response = await request.get(`/et${target?.path ?? ""}`, { maxRedirects: 0 });

    expect([307, 308]).toContain(response.status());
    expect(new URL(response.headers()["location"] ?? "", "http://site").pathname).toBe(target?.path);
  });

  test("each search page exists in its own locale only", async ({ request }) => {
    expect((await request.get("/otsing")).status()).toBe(200);
    expect((await request.get("/en/search")).status()).toBe(200);
    expect((await request.get("/en/otsing")).status()).toBe(404);
    expect((await request.get("/search")).status()).toBe(404);
  });
});

test.describe("response headers", () => {
  test("pages carry the security headers", async ({ request }) => {
    const headers = (await request.get("/")).headers();

    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["content-security-policy"]).not.toContain("'unsafe-eval'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["permissions-policy"]).not.toContain("browsing-topics");
  });

  test("a page preview without the CMS token is rejected, never cached or indexed", async ({ request }) => {
    const response = await request.get("/api/preview/pages/999999999");

    expect(response.status()).toBe(401);
    expect(response.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    expect(response.headers()["cache-control"]).toContain("no-store");
  });

  test("open page of an unknown page answers 404 without the CMS token", async ({ request }) => {
    const response = await request.get("/api/preview/pages/999999999?redirect=1", { maxRedirects: 0 });

    expect(response.status()).toBe(404);
    expect(response.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    expect(response.headers()["cache-control"]).toContain("no-store");
  });
});

test.describe("site files", () => {
  test("robots.txt is plain text and names a sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/plain");
    expect(await response.text()).toMatch(/^Sitemap: \S+\/sitemap\.xml$/m);
  });

  test("sitemap.xml lists pages with absolute URLs", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("xml");
    expect(await response.text()).toMatch(/<urlset[\s\S]*<loc>https?:\/\/[^<]+<\/loc>/);
  });

  test("llms.txt is plain text", async ({ request }) => {
    const response = await request.get("/llms.txt");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/plain");
    expect((await response.text()).trim()).not.toBe("");
  });

  test("favicon.ico is an image", async ({ request }) => {
    const response = await request.get("/favicon.ico");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^image\//);
  });
});

test.describe("api contracts", () => {
  test("the asset proxy refuses an id that is not a Directus asset id", async ({ request }) => {
    expect((await request.get("/api/assets/not-an-asset")).status()).toBe(400);
  });

  test("the GraphQL proxy refuses broken, unknown and oversized operations", async ({ request }) => {
    const post = (data: string) =>
      request.post("/api/graphql", { headers: { "content-type": "application/json" }, data });

    expect((await post("not json")).status()).toBe(400);
    expect((await post(JSON.stringify({ variables: {} }))).status()).toBe(400);
    expect((await post(JSON.stringify({ query: "{ users { email } }" }))).status()).toBe(403);
    expect((await post(JSON.stringify({ query: "x".repeat(graphqlBodyLimit + 1) }))).status()).toBe(413);
  });

  test("the contact endpoint accepts a trapped bot silently", async ({ request }) => {
    const response = await postContact(request, { website: "https://spam.example", elapsed_ms: 10_000 });

    expect(response.status()).toBe(201);
  });

  test("the contact endpoint accepts a too fast submit silently", async ({ request }) => {
    const response = await postContact(request, { website: "", elapsed_ms: contactMinElapsedMs - 1 });

    expect(response.status()).toBe(201);
  });

  test("the contact endpoint refuses an invalid request", async ({ request }) => {
    const response = await postContact(request, { website: "", elapsed_ms: contactMinElapsedMs + 1, email: "x" });

    expect(response.status()).toBe(400);
  });

  test("the contact endpoint refuses an oversized request", async ({ request }) => {
    const response = await postContact(request, "x".repeat(contactBodyLimit + 1));

    expect(response.status()).toBe(413);
  });
});
