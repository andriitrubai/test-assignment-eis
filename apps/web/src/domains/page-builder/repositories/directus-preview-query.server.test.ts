import { describe, expect, it, vi } from "vitest";

import { GraphqlError } from "@/infra/graphql/index.server";

import { PagePreviewExpiredError } from "../lib/page-preview-session";
import { createPreviewQuery } from "./directus-preview-query.server";

const previewQuery = vi.hoisted(() => vi.fn());

vi.mock("@/infra/directus/index.server", () => ({ createDirectusPreviewQuery: () => previewQuery }));

const auth = { token: "a.b.c", clientIp: "203.0.113.9", userAgent: "Browser/1.0" };

const document = {} as Parameters<ReturnType<typeof createPreviewQuery>>[0];

describe("createPreviewQuery", () => {
  it("returns the data of the editor query", async () => {
    previewQuery.mockResolvedValueOnce({ pages: [] });

    await expect(createPreviewQuery(auth)(document, {})).resolves.toEqual({ pages: [] });
  });

  it("turns a 401 from the CMS into an expired preview", async () => {
    previewQuery.mockRejectedValueOnce(new GraphqlError("http", "The GraphQL server answered 401", { status: 401 }));

    await expect(createPreviewQuery(auth)(document, {})).rejects.toBeInstanceOf(PagePreviewExpiredError);
  });

  it("keeps other errors", async () => {
    const failure = new GraphqlError("http", "The GraphQL server answered 500", { status: 500 });
    previewQuery.mockRejectedValueOnce(failure);

    await expect(createPreviewQuery(auth)(document, {})).rejects.toBe(failure);
  });
});
