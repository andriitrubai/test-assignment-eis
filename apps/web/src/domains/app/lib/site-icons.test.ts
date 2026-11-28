import { describe, expect, it } from "vitest";

import { toSiteIcons } from "./site-icons";

describe("toSiteIcons", () => {
  it("points the icon to the asset proxy with the file type", () => {
    expect(
      toSiteIcons({
        id: "0bb96fac-0997-43e1-b9ce-7aadddec6091",
        url: "/api/assets/0bb96fac-0997-43e1-b9ce-7aadddec6091",
        type: "image/svg+xml",
      }),
    ).toEqual({
      icon: { url: "/api/assets/0bb96fac-0997-43e1-b9ce-7aadddec6091", type: "image/svg+xml" },
    });
  });

  it("returns nothing without a favicon", () => {
    expect(toSiteIcons(null)).toBeUndefined();
  });
});
