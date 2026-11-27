import { describe, expect, it, vi } from "vitest";

import { contentButtonSchema, contentImageSchema, contentLinkSchema } from "@/infra/content";

import { toContentButton, toContentButtons } from "./directus-content-button.mapper";
import { toContentImage } from "./directus-content-image.mapper";
import { toContentLink } from "./directus-content-link.mapper";
import { toContentText } from "./directus-content-text.mapper";

import type { DirectusContentMapperContext } from "./directus-content.types";

const context: DirectusContentMapperContext = {
  locale: "en",
  resolvePagePath: (pageId) => (pageId === "2" ? "/services" : null),
};

describe("toContentText", () => {
  it("trims a string and turns an empty one into null", () => {
    expect(toContentText("  Title ")).toBe("Title");
    expect(toContentText("   ")).toBeNull();
    expect(toContentText("")).toBeNull();
    expect(toContentText(null)).toBeNull();
    expect(toContentText(undefined)).toBeNull();
  });
});

describe("toContentImage", () => {
  it("builds the proxy path of a file", () => {
    const image = toContentImage({ id: "f755613b-9954-4e3a-8580-aadad25713a7", width: 1122, height: 1402 });

    expect(image).toEqual({ src: "/api/assets/f755613b-9954-4e3a-8580-aadad25713a7", width: 1122, height: 1402 });
    expect(contentImageSchema.safeParse(image).success).toBe(true);
  });

  it("gives null for no file and for an id that is not an asset id", () => {
    expect(toContentImage(null)).toBeNull();
    expect(toContentImage(undefined)).toBeNull();
    expect(toContentImage({ id: "not-a-uuid", width: 1, height: 1 })).toBeNull();
  });
});

describe("toContentLink", () => {
  it("maps each link type of Directus", () => {
    const links = [
      toContentLink({ type: "raw_url", raw_url: " https://eis.ee ", page: null }, context),
      toContentLink({ type: "page", raw_url: null, page: { id: "2" } }, context),
      toContentLink({ type: "phone", raw_url: " +372 627 9700 ", page: null }, context),
      toContentLink({ type: "email", raw_url: " info@eis.ee ", page: null }, context),
      toContentLink({ type: "contact_us_popup", raw_url: null, page: null }, context),
    ];

    expect(links).toEqual([
      { type: "url", href: "https://eis.ee" },
      { type: "page", href: "/services" },
      { type: "phone", href: "tel:+3726279700" },
      { type: "email", href: "mailto:info@eis.ee" },
      { type: "action", action: "contact-popup" },
    ]);
    expect(links.every((link) => contentLinkSchema.safeParse(link).success)).toBe(true);
  });

  it("asks the resolver with the page id and the locale of the context", () => {
    const resolvePagePath = vi.fn(() => "/x");

    toContentLink({ type: "page", raw_url: null, page: { id: "9" } }, { locale: "et", resolvePagePath });

    expect(resolvePagePath).toHaveBeenCalledExactlyOnceWith("9", "et");
  });

  it.each([
    null,
    undefined,
    { type: "raw_url", raw_url: "  ", page: null },
    { type: "raw_url", raw_url: null, page: null },
    { type: "page", raw_url: null, page: { id: "404" } },
    { type: "page", raw_url: "https://eis.ee", page: null },
    { type: "phone", raw_url: "  ", page: null },
    { type: "email", raw_url: null, page: null },
    { type: "service", raw_url: null, page: null },
    { type: null, raw_url: "https://eis.ee", page: null },
  ])("gives no link for %j", (link) => {
    expect(toContentLink(link, context)).toBeNull();
  });
});

describe("toContentButton", () => {
  const button = {
    label: " Apply ",
    appearance: "primary",
    icon_left: "",
    icon_right: "Icon.ArrowRight",
    link: { type: "page", raw_url: null, page: { id: "2" } },
  };

  it("maps a button to the content shape", () => {
    const mapped = toContentButton(button, context);

    expect(mapped).toEqual({
      label: "Apply",
      appearance: "primary",
      iconLeft: null,
      iconRight: "Icon.ArrowRight",
      link: { type: "page", href: "/services" },
    });
    expect(contentButtonSchema.safeParse(mapped).success).toBe(true);
  });

  it("passes an unknown appearance and an empty label on to the schema", () => {
    const mapped = toContentButton({ ...button, label: " ", appearance: "ghost" }, context);

    expect(mapped).toMatchObject({ label: null, appearance: "ghost" });
    expect(contentButtonSchema.safeParse(mapped).success).toBe(false);
  });

  it("drops a junction row without a button", () => {
    expect(toContentButtons([{ button_id: button }, { button_id: null }, null], context)).toHaveLength(1);
    expect(toContentButtons(null, context)).toEqual([]);
    expect(toContentButtons(undefined, context)).toEqual([]);
  });
});
