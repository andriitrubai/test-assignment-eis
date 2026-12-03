import { describe, expect, it } from "vitest";

import { isPreviewPageId, toFrontendPreviewUrl, toFrontendRedirectUrl, toPreviewPostDocument } from "./preview-post";

describe("isPreviewPageId", () => {
  it("accepts a positive integer id", () => {
    expect(isPreviewPageId("15")).toBe(true);
    expect(isPreviewPageId("0")).toBe(false);
    expect(isPreviewPageId("15/et")).toBe(false);
  });
});

describe("toFrontendPreviewUrl", () => {
  it("builds the website preview address", () => {
    expect(toFrontendPreviewUrl("http://localhost:3000", "15")).toBe("http://localhost:3000/api/preview/pages/15");
    expect(toFrontendPreviewUrl("http://localhost:3000/", "15")).toBe("http://localhost:3000/api/preview/pages/15");
    expect(toFrontendPreviewUrl("not a url", "15")).toBeNull();
  });
});

describe("toFrontendRedirectUrl", () => {
  it("builds the website redirect address for Open page", () => {
    expect(toFrontendRedirectUrl("http://localhost:3000/", "15")).toBe(
      "http://localhost:3000/api/preview/pages/15?redirect=1",
    );
    expect(toFrontendRedirectUrl("http://localhost:3000", "15/et")).toBeNull();
    expect(toFrontendRedirectUrl("not a url", "15")).toBeNull();
  });
});

describe("toPreviewPostDocument", () => {
  it("posts the token in the body and escapes the values", () => {
    const document = toPreviewPostDocument("http://localhost:3000/api/preview/pages/15", {
      token: `jwt"&<`,
      ip: "203.0.113.8",
    });

    expect(document).toContain(`method="post"`);
    expect(document).toContain(`action="http://localhost:3000/api/preview/pages/15"`);
    expect(document).toContain(`name="token" value="jwt&quot;&amp;&lt;"`);
    expect(document).toContain("document.forms[0].submit()");
  });
});
