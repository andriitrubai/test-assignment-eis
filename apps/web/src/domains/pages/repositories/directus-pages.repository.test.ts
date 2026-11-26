import { describe, expect, it, vi } from "vitest";

import { PagesTreeDocument } from "@/infra/directus/generated/graphql";

import { createDirectusPagesRepository } from "./directus-pages.repository";

import type { DirectusServer } from "@/infra/directus/index.server";

describe("createDirectusPagesRepository", () => {
  it("runs the page tree document and maps the answer", async () => {
    const query = vi.fn(() =>
      Promise.resolve({
        pages: [
          {
            id: "1",
            use_as_homepage: true,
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
        isHomepage: true,
        updatedAt: "2026-11-25T15:14:20.811Z",
        translations: { en: { title: "Home", slug: "home" } },
      },
    ]);
  });
});
