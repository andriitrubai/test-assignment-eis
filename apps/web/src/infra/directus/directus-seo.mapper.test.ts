import { describe, expect, it } from "vitest";

import { toSeoFields } from "./directus-seo.mapper";

const imageId = "0bb96fac-0997-43e1-b9ce-7aadddec6091";

describe("toSeoFields", () => {
  it("maps the Directus seo object", () => {
    expect(
      toSeoFields({
        title: " Title ",
        meta_description: "Description",
        og_image: imageId,
        no_index: true,
        no_follow: false,
      }),
    ).toEqual({
      title: "Title",
      description: "Description",
      imageUrl: `/api/assets/${imageId}`,
      noIndex: true,
      noFollow: false,
    });
  });

  it("treats empty strings and invalid image ids as absent", () => {
    expect(toSeoFields({ title: "", meta_description: "  ", og_image: "not-an-id" })).toEqual({
      title: null,
      description: null,
      imageUrl: null,
      noIndex: false,
      noFollow: false,
    });
  });

  it("returns defaults for non-object values", () => {
    for (const value of [null, undefined, "x", [], 1]) {
      expect(toSeoFields(value)).toEqual({
        title: null,
        description: null,
        imageUrl: null,
        noIndex: false,
        noFollow: false,
      });
    }
  });
});
