import { describe, expect, it } from "vitest";

import { findAlternatePath } from "./app-navbar-alternate";

const head = (links: Record<string, string>): Pick<ParentNode, "querySelector"> => ({
  querySelector: (selector: string) => {
    const locale = /hreflang="([^"]+)"/.exec(selector)?.[1];
    const href = locale === undefined ? undefined : links[locale];

    return (href === undefined ? null : { getAttribute: () => href }) as Element | null;
  },
});

describe("findAlternatePath", () => {
  it("returns the path of the alternate link for the locale", () => {
    const root = head({
      en: "http://localhost:3140/en/personal-data-processing",
      et: "http://localhost:3140/isikuandmete-tootlemine",
    });

    expect(findAlternatePath(root, "en")).toBe("/en/personal-data-processing");
    expect(findAlternatePath(root, "et")).toBe("/isikuandmete-tootlemine");
  });

  it("keeps a relative href and its query", () => {
    expect(findAlternatePath(head({ en: "/en/services?type=finding_financing" }), "en")).toBe(
      "/en/services?type=finding_financing",
    );
  });

  it("returns null without an alternate link for the locale", () => {
    expect(findAlternatePath(head({ et: "/meist" }), "en")).toBeNull();
  });
});
