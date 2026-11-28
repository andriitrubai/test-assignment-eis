import { describe, expect, it, vi } from "vitest";

import { PageBlocksDocument, ServicesCatalogDocument } from "@/infra/directus/generated/graphql";

import { createDirectusPageBlocksRepository } from "./directus-page-blocks.repository";

import type { DirectusPageBlocksResponse, DirectusServicesCatalogResponse } from "../types/directus-page-blocks.types";
import type { DirectusServer } from "@/infra/directus/index.server";

const response: DirectusPageBlocksResponse = {
  pages_translations: [
    {
      pages_id: null,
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
        "block_services_catalog",
        "block_cards_grid2",
        "block_cta",
        "block_content",
        "block_split_content",
        "block_hero_service",
        "block_attachments",
        "block_contact_form",
        "block_tabs",
      ],
      statuses: ["published"],
    });
  });

  it("asks for the blocks of a page in any status when unpublished pages are included", async () => {
    const { query, repository } = createRepository();

    await repository.findPageBlocks(
      "1",
      "en",
      { resolvePagePath: () => null, pageTrail: [] },
      { includeUnpublished: true },
    );

    expect(query).toHaveBeenCalledWith(
      PageBlocksDocument,
      expect.objectContaining({ statuses: ["published", "draft", "archived"] }),
    );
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

const catalogResponse: DirectusPageBlocksResponse = {
  pages_translations: [
    {
      pages_id: null,
      blocks: [
        {
          id: "9",
          collection: "block_services_catalog",
          item: { __typename: "block_services_catalog", title: "Leia teenus.", content: null },
        },
      ],
    },
  ],
};

const servicesResponse: DirectusServicesCatalogResponse = {
  pages: [
    {
      id: "4",
      translations: [{ title: "Laenukäendus" }],
      service_details: {
        status: "open",
        service_type: "finding_financing",
        target_group: "sme",
        icon: "Icon.Leaf",
        translations: [{ short_description: "Käendus.", key_info: null }],
      },
    },
  ],
};

describe("createDirectusPageBlocksRepository with the services catalog", () => {
  it("asks for the services in the same language only when the page holds the catalog", async () => {
    const query = vi.fn((document: unknown) =>
      Promise.resolve(document === ServicesCatalogDocument ? servicesResponse : catalogResponse),
    );
    const repository = createDirectusPageBlocksRepository(query as unknown as DirectusServer["query"]);

    const blocks = await repository.findPageBlocks("2", "et", {
      resolvePagePath: () => "/laenukaeendus",
      pageTrail: [],
    });

    expect(query).toHaveBeenCalledTimes(2);
    expect(query).toHaveBeenLastCalledWith(ServicesCatalogDocument, { language: "et-EE" });
    expect(blocks).toEqual([
      {
        id: "9",
        key: "block-services-catalog",
        data: {
          title: "Leia teenus.",
          content: null,
          services: [
            {
              id: "4",
              title: "Laenukäendus",
              description: "Käendus.",
              href: "/laenukaeendus",
              icon: "Icon.Leaf",
              status: "open",
              serviceType: "finding_financing",
              targetGroup: "sme",
              meta: [],
            },
          ],
        },
      },
    ]);
  });
});
