import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createPageRevalidationHandler,
  handlePageRevalidation,
  pageRevalidationSecretHeader,
} from "./page-revalidation.handler.server";

const revalidatePath = vi.hoisted(() => vi.fn());

vi.mock("next/cache", () => ({ revalidatePath }));

const toRequest = (body: unknown, secret?: string): Request => {
  return new Request("http://localhost:3000/api/revalidate", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: secret === undefined ? {} : { [pageRevalidationSecretHeader]: secret },
  });
};

beforeEach(() => {
  vi.stubEnv("REVALIDATE_SECRET", "s3cret");
});

afterEach(() => {
  vi.unstubAllEnvs();
  revalidatePath.mockReset();
});

describe("handlePageRevalidation", () => {
  it("revalidates the route path of the page", async () => {
    const response = await handlePageRevalidation(toRequest({ locale: "et", path: "/teenused" }, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, locale: "et", path: "/teenused" });
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith("/et/teenused");
  });

  it("answers 401 without the secret and with a wrong one", async () => {
    const body = { locale: "et", path: "/teenused" };

    expect((await handlePageRevalidation(toRequest(body))).status).toBe(401);
    expect((await handlePageRevalidation(toRequest(body, "wrong"))).status).toBe(401);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("answers 400 for an unknown locale, a malformed path and a body that is not JSON", async () => {
    expect((await handlePageRevalidation(toRequest({ locale: "ru", path: "/" }, "s3cret"))).status).toBe(400);
    expect((await handlePageRevalidation(toRequest({ locale: "et", path: "x" }, "s3cret"))).status).toBe(400);
    expect((await handlePageRevalidation(toRequest("not json", "s3cret"))).status).toBe(400);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("checks the secret before it reads the body", async () => {
    const response = await handlePageRevalidation(toRequest("not json", "wrong"));

    expect(response.status).toBe(401);
  });
});

describe("createPageRevalidationHandler", () => {
  const body = { locale: "et", path: "/teenused/" };

  it("runs the check with the target and revalidates when it finds no problem", async () => {
    const check = vi.fn(() => Promise.resolve(null));

    const response = await createPageRevalidationHandler(check)(toRequest(body, "s3cret"));

    expect(check).toHaveBeenCalledExactlyOnceWith({ locale: "et", path: "/teenused", routePath: "/et/teenused" });
    expect(response.status).toBe(200);
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith("/et/teenused");
  });

  it("answers 422 with the problem and leaves the cache when the check finds one", async () => {
    const check = vi.fn(() => Promise.resolve('The block "block-hero" (id 1) has invalid data. title: Required'));

    const response = await createPageRevalidationHandler(check)(toRequest(body, "s3cret"));

    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({
      revalidated: false,
      message: 'The block "block-hero" (id 1) has invalid data. title: Required',
    });
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("answers 502 and leaves the cache when the check throws", async () => {
    const check = vi.fn(() => Promise.reject(new Error("fetch failed")));

    const response = await createPageRevalidationHandler(check)(toRequest(body, "s3cret"));

    expect(response.status).toBe(502);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("does not run the check for a wrong secret or a malformed body", async () => {
    const check = vi.fn(() => Promise.resolve(null));
    const handler = createPageRevalidationHandler(check);

    expect((await handler(toRequest(body, "wrong"))).status).toBe(401);
    expect((await handler(toRequest({ locale: "ru", path: "/" }, "s3cret"))).status).toBe(400);
    expect(check).not.toHaveBeenCalled();
  });
});

describe("site revalidation", () => {
  const body = { scope: "site" };

  it("revalidates the root layout when the site check finds no problem", async () => {
    const check = vi.fn(() => Promise.resolve(null));
    const checkSite = vi.fn(() => Promise.resolve(null));

    const response = await createPageRevalidationHandler(check, checkSite)(toRequest(body, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, scope: "site" });
    expect(checkSite).toHaveBeenCalledOnce();
    expect(check).not.toHaveBeenCalled();
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith("/", "layout");
  });

  it("answers 422 with the problem and leaves the cache when the site check finds one", async () => {
    const checkSite = vi.fn(() => Promise.resolve('The app settings of the locale "et" has invalid data.'));

    const response = await createPageRevalidationHandler(undefined, checkSite)(toRequest(body, "s3cret"));

    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({
      revalidated: false,
      message: 'The app settings of the locale "et" has invalid data.',
    });
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("answers 502 and leaves the cache when the site check throws", async () => {
    const checkSite = vi.fn(() => Promise.reject(new Error("fetch failed")));

    const response = await createPageRevalidationHandler(undefined, checkSite)(toRequest(body, "s3cret"));

    expect(response.status).toBe(502);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("needs the secret", async () => {
    const checkSite = vi.fn(() => Promise.resolve(null));

    expect((await createPageRevalidationHandler(undefined, checkSite)(toRequest(body, "wrong"))).status).toBe(401);
    expect(checkSite).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("accepts all set to true as the same site revalidation", async () => {
    const response = await handlePageRevalidation(toRequest({ all: true }, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, all: true });
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith("/", "layout");
  });
});

describe("revalidation by page id", () => {
  const resolvePagePaths = vi.fn(() => Promise.resolve({ et: "/teenused", en: "/services" }));

  it("checks every locale path and revalidates them", async () => {
    const check = vi.fn(() => Promise.resolve(null));

    const response = await createPageRevalidationHandler(
      check,
      undefined,
      resolvePagePaths,
    )(toRequest({ id: "2" }, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, id: "2", paths: { et: "/teenused", en: "/services" } });
    expect(resolvePagePaths).toHaveBeenCalledExactlyOnceWith("2");
    expect(revalidatePath).toHaveBeenCalledTimes(2);
    expect(revalidatePath).toHaveBeenNthCalledWith(1, "/et/teenused");
    expect(revalidatePath).toHaveBeenNthCalledWith(2, "/en/services");
  });

  it("answers 404 when the page is not published", async () => {
    const response = await createPageRevalidationHandler(
      undefined,
      undefined,
      async () => null,
    )(toRequest({ id: "9" }, "s3cret"));

    expect(response.status).toBe(404);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("answers 422 and leaves the cache when a locale check finds a problem", async () => {
    const check = vi.fn(() => Promise.resolve('The block "block-hero" (id 1) has invalid data. title: Required'));

    const response = await createPageRevalidationHandler(
      check,
      undefined,
      resolvePagePaths,
    )(toRequest({ id: 2 }, "s3cret"));

    expect(response.status).toBe(422);
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});
