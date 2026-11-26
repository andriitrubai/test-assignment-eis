import { describe, expect, it, vi } from "vitest";

import { ScaffoldDocument } from "@/infra/directus/generated/graphql";

import { createDirectusScaffoldRepository } from "./directus-scaffold.repository";

import type { DirectusScaffoldResponse } from "../types/directus-scaffold.types";
import type { DirectusServer } from "@/infra/directus/index.server";

const response: DirectusScaffoldResponse = {
  settings: {
    logo: null,
    social_links: [],
    header_translations: [{ navigation: [], right_side_links: [] }],
    footer_translations: [
      {
        column1_title: "Estonia",
        column1_content: null,
        column2_title: "Explore",
        column3_title: "Discover",
        copyright: null,
        column1_links: [],
        column2_links: [],
        column3_links: [],
        policies_links: [
          {
            link_with_icon_id: {
              label: "Privacy",
              icon_left: null,
              icon_right: null,
              link: { type: "page", raw_url: null, page: { id: "6" } },
            },
          },
        ],
      },
    ],
  },
};

const createRepository = () => {
  const query = vi.fn(() => Promise.resolve(response));

  return { query, repository: createDirectusScaffoldRepository(query as unknown as DirectusServer["query"]) };
};

describe("createDirectusScaffoldRepository", () => {
  it("asks for the settings in the Directus language", async () => {
    const { query, repository } = createRepository();

    await repository.findScaffold("et", () => null);

    expect(query).toHaveBeenCalledExactlyOnceWith(ScaffoldDocument, { language: "et-EE" });
  });

  it("maps the answer and resolves page links with the resolver and the locale it was given", async () => {
    const { repository } = createRepository();
    const resolvePagePath = vi.fn(() => "/privaatsus");

    const scaffold = await repository.findScaffold("et", resolvePagePath);

    expect(resolvePagePath).toHaveBeenCalledExactlyOnceWith("6", "et");
    expect(scaffold).toMatchObject({
      navbar: { logo: null, directions: [], topLinks: [] },
      footer: { legalLinks: [{ label: "Privacy", link: { type: "page", href: "/privaatsus" } }] },
    });
  });
});
