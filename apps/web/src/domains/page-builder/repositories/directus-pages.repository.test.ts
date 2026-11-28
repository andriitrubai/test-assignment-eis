import { describe, expect, it, vi } from "vitest";

import { PagePreviewDocument, PagesTreeDocument } from "@/infra/directus/generated/graphql";

import { createDirectusPagesRepository } from "./directus-pages.repository";

import type { DirectusServer } from "@/infra/directus/index.server";

describe("createDirectusPagesRepository", () => {
  it("runs the page tree document and maps the answer", async () => {
    const query = vi.fn(() =>
      Promise.resolve({
        pages: [
          {
            id: "1",
            type: "home",
            date_created: null,
            date_updated: "2026-11-25T15:14:20.811Z",
            parent: null,
            translations: [{ slug: "home", title: "Home", languages_code: { code: "en-US" } }],
          },
        ],
      }),
    );

    const repository = createDirectusPagesRepository(query as unknown as DirectusServer["query"]);
    const nodes = await repository.findPublishedNodes();

    expect(query).toHaveBeenCalledWith(PagesTreeDocument, {});
    expect(nodes).toEqual([
      {
        id: "1",
        parentId: null,
        type: "home",
        updatedAt: "2026-11-25T15:14:20.811Z",
        translations: { en: { title: "Home", slug: "home" } },
      },
    ]);
  });

  it("runs the page preview document filtered by id and maps the page", async () => {
    const query = vi.fn(() =>
      Promise.resolve({
        pages: [
          {
            id: "5",
            type: "regular_page",
            date_created: "2026-11-25T15:14:20.811Z",
            date_updated: null,
            parent: { id: "1" },
            translations: [{ slug: "draft", title: "Draft", languages_code: { code: "et-EE" } }],
          },
        ],
      }),
    );

    const repository = createDirectusPagesRepository(query as unknown as DirectusServer["query"]);

    expect(await repository.findNodeById("5")).toEqual({
      id: "5",
      parentId: "1",
      type: "regular_page",
      updatedAt: "2026-11-25T15:14:20.811Z",
      translations: { et: { title: "Draft", slug: "draft" } },
    });
    expect(query).toHaveBeenCalledWith(PagePreviewDocument, { id: "5" });
  });

  it("returns null when the page does not exist", async () => {
    const query = vi.fn(() => Promise.resolve({ pages: [] }));

    const repository = createDirectusPagesRepository(query as unknown as DirectusServer["query"]);

    expect(await repository.findNodeById("404")).toBeNull();
  });
});
