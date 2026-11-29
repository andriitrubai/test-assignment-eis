import { describe, expect, it } from "vitest";

import { toPageMetadata } from "./page-metadata";

import type { SeoFields } from "@/infra/content";

const imageId = "0bb96fac-0997-43e1-b9ce-7aadddec6091";
const siteImageId = "f755613b-9954-4e3a-8580-aadad25713a7";

const emptySeo: SeoFields = { title: null, description: null, imageUrl: null, noIndex: false, noFollow: false };
const alternates = { canonical: "/en/services", languages: { en: "/en/services", et: "/teenused" } };

describe("toPageMetadata", () => {
  it("maps the page seo to description, openGraph, twitter and robots", () => {
    const metadata = toPageMetadata({
      page: { title: "Services" },
      locale: "en",
      alternates,
      pageSeo: { ...emptySeo, title: "SEO title", description: "SEO description", imageUrl: `/api/assets/${imageId}` },
      siteSeo: { ...emptySeo, title: "EIS" },
    });

    expect(metadata.title).toEqual({ absolute: "SEO title" });
    expect(metadata.description).toBe("SEO description");
    expect(metadata.alternates).toBe(alternates);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      siteName: "EIS",
      locale: "en_US",
      url: "/en/services",
      title: "SEO title",
      description: "SEO description",
      images: [`/api/assets/${imageId}`],
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: "SEO title",
      description: "SEO description",
      images: [`/api/assets/${imageId}`],
    });
  });

  it("falls back to the page title, the site description and the site image", () => {
    const metadata = toPageMetadata({
      page: { title: "Services" },
      locale: "et",
      alternates,
      pageSeo: emptySeo,
      siteSeo: { ...emptySeo, description: "Site description", imageUrl: `/api/assets/${siteImageId}` },
    });

    expect(metadata.title).toBe("Services");
    expect(metadata.description).toBe("Site description");
    expect(metadata.openGraph).toMatchObject({
      siteName: "EIS",
      locale: "et_EE",
      title: "Services",
      images: [`/api/assets/${siteImageId}`],
    });
  });

  it("uses the summary card without an image and omits an empty description", () => {
    const metadata = toPageMetadata({
      page: { title: "Services" },
      locale: "en",
      alternates,
      pageSeo: emptySeo,
      siteSeo: emptySeo,
    });

    expect(metadata.description).toBeUndefined();
    expect(metadata.twitter).toMatchObject({ card: "summary" });
    expect(metadata.openGraph).not.toHaveProperty("images", expect.anything());
  });

  it("respects the noindex and nofollow flags of the page and the site", () => {
    expect(
      toPageMetadata({
        page: { title: "Services" },
        locale: "en",
        alternates,
        pageSeo: { ...emptySeo, noIndex: true },
        siteSeo: emptySeo,
      }).robots,
    ).toEqual({ index: false, follow: true });
    expect(
      toPageMetadata({
        page: { title: "Services" },
        locale: "en",
        alternates,
        pageSeo: emptySeo,
        siteSeo: { ...emptySeo, noFollow: true },
      }).robots,
    ).toEqual({ index: true, follow: false });
  });
});
