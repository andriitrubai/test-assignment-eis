import { describe, expect, it } from "vitest";

import { appSettingsSchema } from "../schemas/app-settings.schema";

import { toAppSettingsData } from "./directus-app-settings.mapper";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type {
  DirectusAppNavbar,
  DirectusAppSettingsResponse,
  DirectusAppSettings,
} from "../types/directus-app-settings.types";

const context: DirectusContentMapperContext = {
  locale: "en",
  resolvePagePath: (pageId) => (pageId === "6" ? "/privacy-policy" : null),
};

const noLink = { type: null, raw_url: null, page: null };

const iconLink = (
  label: string,
  link: { type: string | null; raw_url: string | null; page: { id: string } | null },
) => ({
  link_with_icon_id: { label, icon_left: " ", icon_right: "Icon.ArrowRight", link },
});

const direction = {
  id: "1",
  label: " Company in Estonia ",
  action_button: {
    label: "Contact us",
    appearance: "primary",
    icon_left: null,
    icon_right: "Icon.ArrowRight",
    link: { type: "contact_us_popup", raw_url: null, page: null },
  },
  children: [
    {
      id: "1",
      label: "Opportunities",
      children: [
        {
          group_label: "By type",
          links: [{ labeled_link_id: { label: "Find funding", link: null } }, { labeled_link_id: null }],
        },
      ],
    },
    null,
  ],
};

const header: DirectusAppNavbar = {
  navigation: [direction, null],
  right_side_links: [iconLink("Accessibility", noLink)],
};

const settings: DirectusAppSettings = {
  logo: { id: "3ef5a5f4-492c-4c71-9668-9e551924525b", width: null, height: null },
  social_links: [
    {
      social_link_id: {
        label: "LinkedIn",
        icon: "Icon.SocialLinkedin",
        link: { type: "raw_url", raw_url: "https://www.linkedin.com", page: null },
      },
    },
    { social_link_id: null },
    null,
  ],
  header_translations: [header],
  footer_translations: [
    {
      column1_title: "Estonia",
      column1_content: "<p>About</p>",
      column2_title: "Explore",
      column3_title: "Discover Estonia",
      copyright: "",
      column1_links: [iconLink("info@estonia.ee", { type: "raw_url", raw_url: "mailto:info@estonia.ee", page: null })],
      column2_links: [iconLink("Overview", noLink), null],
      column3_links: null,
      policies_links: [iconLink("Privacy policy", { type: "page", raw_url: null, page: { id: "6" } })],
    },
  ],
};

const response: DirectusAppSettingsResponse = { settings };

describe("toAppSettingsData", () => {
  it("maps the settings to data that passes the schema", () => {
    const data = toAppSettingsData(response, context);

    expect(appSettingsSchema.safeParse(data).success).toBe(true);
    expect(data).toEqual({
      navbar: {
        logo: { src: "/api/assets/3ef5a5f4-492c-4c71-9668-9e551924525b", width: null, height: null },
        directions: [
          {
            id: "1",
            label: "Company in Estonia",
            action: {
              label: "Contact us",
              appearance: "primary",
              iconLeft: null,
              iconRight: "Icon.ArrowRight",
              link: { type: "action", action: "contact-popup" },
            },
            items: [
              {
                id: "1",
                label: "Opportunities",
                groups: [{ label: "By type", links: [{ label: "Find funding", link: null }] }],
              },
            ],
          },
        ],
        topLinks: [{ label: "Accessibility", iconLeft: null, iconRight: "Icon.ArrowRight", link: null }],
      },
      footer: {
        about: {
          title: "Estonia",
          description: "<p>About</p>",
          contacts: [
            {
              label: "info@estonia.ee",
              iconLeft: null,
              iconRight: "Icon.ArrowRight",
              link: { type: "url", href: "mailto:info@estonia.ee" },
            },
          ],
        },
        columns: [
          {
            title: "Explore",
            links: [{ label: "Overview", iconLeft: null, iconRight: "Icon.ArrowRight", link: null }],
          },
          { title: "Discover Estonia", links: [] },
        ],
        socialLinks: [
          { label: "LinkedIn", icon: "Icon.SocialLinkedin", link: { type: "url", href: "https://www.linkedin.com" } },
        ],
        copyright: null,
        legalLinks: [
          {
            label: "Privacy policy",
            iconLeft: null,
            iconRight: "Icon.ArrowRight",
            link: { type: "page", href: "/privacy-policy" },
          },
        ],
      },
    });
  });

  it("gives null parts that fail the schema when a translation or the settings are missing", () => {
    const noTranslations = { settings: { ...settings, header_translations: [], footer_translations: null } };

    expect(toAppSettingsData(noTranslations, context)).toEqual({ navbar: null, footer: null });
    expect(toAppSettingsData({ settings: null }, context)).toEqual({ navbar: null, footer: null });
    expect(appSettingsSchema.safeParse(toAppSettingsData({ settings: null }, context)).success).toBe(false);
  });

  it("passes an empty direction label on to the schema", () => {
    const emptyLabel = {
      settings: { ...settings, header_translations: [{ ...header, navigation: [{ ...direction, label: "  " }] }] },
    };

    expect(appSettingsSchema.safeParse(toAppSettingsData(emptyLabel, context)).success).toBe(false);
  });
});
