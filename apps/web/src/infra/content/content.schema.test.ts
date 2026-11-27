import { describe, expect, it } from "vitest";

import { contentButtonSchema } from "./content-button.schema";
import { contentImageSchema } from "./content-image.schema";
import { contentLinkSchema } from "./content-link.schema";

describe("contentLinkSchema", () => {
  it.each([
    { type: "page", href: "/teenused/laenukaendus" },
    { type: "url", href: "https://eis.ee" },
    { type: "url", href: "tel:6279700" },
    { type: "phone", href: "tel:+3726279700" },
    { type: "email", href: "mailto:info@eis.ee" },
    { type: "action", action: "contact-popup" },
  ])("accepts %j", (link) => {
    expect(contentLinkSchema.parse(link)).toEqual(link);
  });

  it.each([
    { type: "page", href: "teenused" },
    { type: "page", href: "https://eis.ee" },
    { type: "url", href: "" },
    { type: "url" },
    { type: "action", action: "open-chat" },
    { type: "phone", href: "627 9700" },
    { type: "phone", href: "tel:627 9700" },
    { type: "email", href: "info@eis.ee" },
    { type: "service", href: "/x" },
    { href: "/x" },
    null,
  ])("rejects %j", (link) => {
    expect(contentLinkSchema.safeParse(link).success).toBe(false);
  });
});

describe("contentButtonSchema", () => {
  const button = {
    label: "Saada päring",
    appearance: "primary",
    iconLeft: null,
    iconRight: "Icon.ArrowRight",
    link: { type: "page", href: "/kontakt" },
  };

  it("accepts a button with and without a link", () => {
    expect(contentButtonSchema.parse(button)).toEqual(button);
    expect(contentButtonSchema.parse({ ...button, link: null })).toEqual({ ...button, link: null });
  });

  it.each([
    { ...button, label: "" },
    { ...button, appearance: "ghost" },
    { ...button, iconLeft: "" },
    { ...button, iconRight: undefined },
    { ...button, link: { type: "page", href: "kontakt" } },
  ])("rejects %j", (value) => {
    expect(contentButtonSchema.safeParse(value).success).toBe(false);
  });
});

describe("contentImageSchema", () => {
  it("accepts an image with and without its size", () => {
    const image = { src: "/api/assets/f755613b-9954-4e3a-8580-aadad25713a7", width: 1440, height: 640 };

    expect(contentImageSchema.parse(image)).toEqual(image);
    expect(contentImageSchema.parse({ ...image, width: null, height: null })).toEqual({
      ...image,
      width: null,
      height: null,
    });
  });

  it.each([
    { src: "", width: 1, height: 1 },
    { src: "/a", width: 0, height: 1 },
    { src: "/a", width: 1.5, height: 1 },
    { src: "/a", width: 1 },
    { width: 1, height: 1 },
  ])("rejects %j", (value) => {
    expect(contentImageSchema.safeParse(value).success).toBe(false);
  });
});
