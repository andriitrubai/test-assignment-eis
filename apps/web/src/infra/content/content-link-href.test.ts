import { describe, expect, it } from "vitest";

import { isExternalContentLink, toContentLinkHref } from "./content-link-href";

describe("toContentLinkHref", () => {
  it("gives the href of a page, url, phone and email link, and null for an action or no link", () => {
    expect(toContentLinkHref({ type: "page", href: "/kontakt" })).toBe("/kontakt");
    expect(toContentLinkHref({ type: "url", href: "tel:6279700" })).toBe("tel:6279700");
    expect(toContentLinkHref({ type: "phone", href: "tel:6279700" })).toBe("tel:6279700");
    expect(toContentLinkHref({ type: "email", href: "mailto:info@eis.ee" })).toBe("mailto:info@eis.ee");
    expect(toContentLinkHref({ type: "action", action: "contact-popup" })).toBeNull();
    expect(toContentLinkHref(null)).toBeNull();
  });
});

describe("isExternalContentLink", () => {
  it("is true for an http or https url only", () => {
    expect(isExternalContentLink({ type: "url", href: "https://eis.ee" })).toBe(true);
    expect(isExternalContentLink({ type: "url", href: "HTTP://eis.ee" })).toBe(true);
    expect(isExternalContentLink({ type: "url", href: "mailto:info@eis.ee" })).toBe(false);
    expect(isExternalContentLink({ type: "page", href: "/kontakt" })).toBe(false);
    expect(isExternalContentLink({ type: "email", href: "mailto:info@eis.ee" })).toBe(false);
    expect(isExternalContentLink(null)).toBe(false);
  });
});
