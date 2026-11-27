import { describe, expect, it } from "vitest";

import { isDirectusAssetId, toDirectusAssetPath, toDirectusAssetSearch, toDirectusAssetUrl } from "./directus-assets";

const assetId = "f755613b-9954-4e3a-8580-aadad25713a7";

describe("isDirectusAssetId", () => {
  it("accepts a UUID in either case", () => {
    expect(isDirectusAssetId(assetId)).toBe(true);
    expect(isDirectusAssetId(assetId.toUpperCase())).toBe(true);
  });

  it.each(["", "1", "f755613b", `${assetId}/..`, `../${assetId}`, `${assetId}?key=1`, ` ${assetId}`])(
    "rejects %j",
    (value) => {
      expect(isDirectusAssetId(value)).toBe(false);
    },
  );
});

describe("toDirectusAssetPath", () => {
  it("gives the proxy path of an asset", () => {
    expect(toDirectusAssetPath(assetId)).toBe(`/api/assets/${assetId}`);
    expect(toDirectusAssetPath(assetId, {})).toBe(`/api/assets/${assetId}`);
  });

  it("adds each transform parameter it is given, in a fixed order", () => {
    expect(toDirectusAssetPath(assetId, { width: 640 })).toBe(`/api/assets/${assetId}?width=640`);
    expect(
      toDirectusAssetPath(assetId, {
        fit: "contain",
        format: "webp",
        withoutEnlargement: true,
        quality: 80,
        height: 360,
        width: 640,
      }),
    ).toBe(`/api/assets/${assetId}?width=640&height=360&quality=80&withoutEnlargement=true&format=webp&fit=contain`);
  });

  it("asks Directus for a download", () => {
    expect(toDirectusAssetPath(assetId, { download: true })).toBe(`/api/assets/${assetId}?download=true`);
    expect(toDirectusAssetPath(assetId, { width: 640, download: true })).toBe(
      `/api/assets/${assetId}?width=640&download=true`,
    );
    expect(toDirectusAssetPath(assetId, { download: false })).toBe(`/api/assets/${assetId}`);
  });

  it("skips a parameter that is undefined", () => {
    expect(toDirectusAssetPath(assetId, { width: undefined, height: 200 })).toBe(`/api/assets/${assetId}?height=200`);
  });

  it("throws for a value that is not an asset id", () => {
    expect(() => toDirectusAssetPath("../users")).toThrow('"../users" is not an asset id.');
  });
});

describe("toDirectusAssetUrl", () => {
  it("builds the Directus address of an asset with its query", () => {
    const directusUrl = new URL("http://cms:8055");

    expect(toDirectusAssetUrl(directusUrl, assetId, "")).toBe(`http://cms:8055/assets/${assetId}`);
    expect(toDirectusAssetUrl(directusUrl, assetId, "width=640&fit=cover")).toBe(
      `http://cms:8055/assets/${assetId}?width=640&fit=cover`,
    );
  });
});

describe("toDirectusAssetSearch", () => {
  const search = (query: string): string => toDirectusAssetSearch(new URLSearchParams(query));

  it("keeps the transform parameters in a fixed order", () => {
    expect(search("fit=contain&format=webp&withoutEnlargement=true&quality=80&height=360&width=640")).toBe(
      "width=640&height=360&quality=80&withoutEnlargement=true&format=webp&fit=contain",
    );
  });

  it("drops a parameter it does not know", () => {
    expect(search("width=640&access_token=secret&key=thumb&download=1")).toBe("width=640");
    expect(search("")).toBe("");
  });

  it.each([
    "width=0",
    "width=-5",
    "width=8193",
    "width=1e3",
    "height=abc",
    "quality=101",
    "quality=0",
    "withoutEnlargement=1",
    "format=avif",
    "format=svg",
    "fit=fill",
  ])("drops the invalid value %s", (query) => {
    expect(search(query)).toBe("");
  });

  it("keeps download=true only", () => {
    expect(search("download=true")).toBe("download=true");
    expect(search("width=640&download=true")).toBe("width=640&download=true");
    expect(search("download=false")).toBe("");
    expect(search("download")).toBe("");
  });

  it("takes the first value of a repeated parameter", () => {
    expect(search("width=100&width=9000")).toBe("width=100");
  });
});
