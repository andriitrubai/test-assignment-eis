import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { handlePageRevalidation, pageRevalidationSecretHeader } from "./page-revalidation.handler.server";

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
