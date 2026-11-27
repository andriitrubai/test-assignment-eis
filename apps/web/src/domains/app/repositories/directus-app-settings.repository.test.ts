import { describe, expect, it, vi } from "vitest";

import { AppSettingsDocument } from "@/infra/directus/generated/graphql";

import { createDirectusAppSettingsRepository } from "./directus-app-settings.repository";

import type { DirectusAppSettingsResponse } from "../types/directus-app-settings.types";
import type { DirectusServer } from "@/infra/directus/index.server";

const response: DirectusAppSettingsResponse = {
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

  return { query, repository: createDirectusAppSettingsRepository(query as unknown as DirectusServer["query"]) };
};

describe("createDirectusAppSettingsRepository", () => {
  it("asks for the settings in the Directus language", async () => {
    const { query, repository } = createRepository();

    await repository.findAppSettings("et", () => null);

    expect(query).toHaveBeenCalledExactlyOnceWith(AppSettingsDocument, { language: "et-EE" });
  });

  it("maps the answer and resolves page links with the resolver and the locale it was given", async () => {
    const { repository } = createRepository();
    const resolvePagePath = vi.fn(() => "/privaatsus");

    const appSettings = await repository.findAppSettings("et", resolvePagePath);

    expect(resolvePagePath).toHaveBeenCalledExactlyOnceWith("6", "et");
    expect(appSettings).toMatchObject({
      navbar: { logo: null, directions: [], topLinks: [] },
      footer: { legalLinks: [{ label: "Privacy", link: { type: "page", href: "/privaatsus" } }] },
    });
  });
});
