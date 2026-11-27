import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  allPagesRoute,
  handlePageRevalidation,
  pageRevalidationSecretHeader,
} from "./page-revalidation.handler.server";

import type { PageIndex } from "../models/page-tree.model";

const revalidatePath = vi.hoisted(() => vi.fn());
const getPageIndex = vi.hoisted(() => vi.fn<() => Promise<PageIndex>>());

vi.mock("next/cache", () => ({ revalidatePath }));
vi.mock("../services/pages.service.server", () => ({ getPageIndex }));

const toRequest = (body: unknown, secret?: string): Request => {
  return new Request("http://localhost:3000/api/revalidate", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: secret === undefined ? {} : { [pageRevalidationSecretHeader]: secret },
  });
};

const indexWith = (id: string, paths: PageIndex["pages"][number]["paths"]): PageIndex => {
  return {
    pages: [{ id, updatedAt: null, titles: {}, paths }],
    find: () => null,
    findRedirect: () => null,
  };
};

beforeEach(() => {
  vi.stubEnv("REVALIDATE_SECRET", "s3cret");
  getPageIndex.mockResolvedValue(indexWith("2", { et: "/teenused", en: "/services" }));
});

afterEach(() => {
  vi.unstubAllEnvs();
  revalidatePath.mockReset();
  getPageIndex.mockReset();
});

describe("handlePageRevalidation", () => {
  it("resolves the published page and revalidates each locale path", async () => {
    const response = await handlePageRevalidation(toRequest({ id: "2" }, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      revalidated: true,
      id: "2",
      paths: { et: "/teenused", en: "/services" },
    });
    expect(revalidatePath).toHaveBeenNthCalledWith(1, "/et/teenused");
    expect(revalidatePath).toHaveBeenNthCalledWith(2, "/en/services");
    expect(revalidatePath).toHaveBeenCalledTimes(2);
  });

  it("accepts a numeric id and skips a locale the page has no path in", async () => {
    getPageIndex.mockResolvedValue(indexWith("3", { et: "/" }));

    const response = await handlePageRevalidation(toRequest({ id: 3 }, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, id: "3", paths: { et: "/" } });
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith("/et");
  });

  it("revalidates every page under the locale layout in one call", async () => {
    const response = await handlePageRevalidation(toRequest({ all: true }, "s3cret"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, all: true });
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith(allPagesRoute, "layout");
    expect(getPageIndex).not.toHaveBeenCalled();
  });

  it("answers 404 when the id is not a published page", async () => {
    const response = await handlePageRevalidation(toRequest({ id: "9" }, "s3cret"));

    expect(response.status).toBe(404);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("answers 401 without the secret and with a wrong one", async () => {
    const body = { id: "2" };

    expect((await handlePageRevalidation(toRequest(body))).status).toBe(401);
    expect((await handlePageRevalidation(toRequest(body, "wrong"))).status).toBe(401);
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(getPageIndex).not.toHaveBeenCalled();
  });

  it("answers 400 for a body that has no page id and for a body that is not JSON", async () => {
    expect((await handlePageRevalidation(toRequest({ id: "teenused" }, "s3cret"))).status).toBe(400);
    expect((await handlePageRevalidation(toRequest("not json", "s3cret"))).status).toBe(400);
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(getPageIndex).not.toHaveBeenCalled();
  });

  it("checks the secret before it reads the body", async () => {
    const response = await handlePageRevalidation(toRequest("not json", "wrong"));

    expect(response.status).toBe(401);
  });
});
