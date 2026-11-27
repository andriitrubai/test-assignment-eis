import { describe, expect, it, vi } from "vitest";

import { PageBlocksDocument } from "@/infra/directus/generated/graphql";

import { createDirectusPageBlocksRepository } from "./directus-page-blocks.repository";

import type { DirectusPageBlocksResponse } from "../types/directus-page-blocks.types";
import type { DirectusServer } from "@/infra/directus/index.server";

const response: DirectusPageBlocksResponse = {
  pages_translations: [
    {
      blocks: [
        {
          id: "7",
          collection: "block_cards_grid",
          item: {
            __typename: "block_cards_grid",
            title: "Goals",
            items: [
              {
                title: "Grow",
                description: "Find funding.",
                image: null,
                link: { type: "page", raw_url: null, page: { id: "2" } },
              },
            ],
          },
        },
      ],
    },
  ],
};

const createRepository = () => {
  const query = vi.fn(() => Promise.resolve(response));

  return { query, repository: createDirectusPageBlocksRepository(query as unknown as DirectusServer["query"]) };
};

describe("createDirectusPageBlocksRepository", () => {
  it("asks for the blocks of a page in the Directus language, for the collections that have a mapper", async () => {
    const { query, repository } = createRepository();

    await repository.findPageBlocks("1", "en", { resolvePagePath: () => null, pageTrail: [] });

    expect(query).toHaveBeenCalledOnce();
    expect(query).toHaveBeenCalledWith(PageBlocksDocument, {
      pageId: "1",
      language: "en-US",
      collections: [
        "block_hero",
        "block_cards_grid",
        "block_split_banner",
        "block_text_cards",
        "block_list_image",
        "block_hero_with_numbers",
      ],
    });
  });

  it("maps the answer and resolves page links with the resolver and the locale it was given", async () => {
    const { repository } = createRepository();
    const resolvePagePath = vi.fn(() => "/services");

    const blocks = await repository.findPageBlocks("1", "en", { resolvePagePath, pageTrail: [] });

    expect(resolvePagePath).toHaveBeenCalledWith("2", "en");
    expect(blocks).toEqual([
      {
        id: "7",
        key: "block-cards-grid",
        data: {
          title: "Goals",
          items: [
            { title: "Grow", description: "Find funding.", image: null, link: { type: "page", href: "/services" } },
          ],
        },
      },
    ]);
  });
});
