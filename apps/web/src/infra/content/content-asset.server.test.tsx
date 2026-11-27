import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Flag, Icon, Pictogram } from "@eis/dds-assets";

vi.mock("server-only", () => ({}));

const { ContentAsset, resolveContentAsset } = await import("./content-asset.server");

describe("resolveContentAsset", () => {
  it("finds a component by its namespace and name", () => {
    expect(resolveContentAsset("Icon.Phone")).toBe(Icon.Phone);
    expect(resolveContentAsset("Pictogram.Book1")).toBe(Pictogram.Book1);
    expect(resolveContentAsset("Flag.Ee")).toBe(Flag.Ee);
  });

  it.each(["Icon.Nope", "icon.phone", "Phone", "Icon.names", "Icon.Phone.x", "__proto__.toString", ""])(
    "gives null for %j",
    (name) => {
      expect(resolveContentAsset(name)).toBeNull();
    },
  );
});

describe("ContentAsset", () => {
  it("renders the svg of a known name and nothing for an empty one", () => {
    expect(renderToStaticMarkup(<ContentAsset name="Icon.Phone" />)).toMatch(/^<svg/);
    expect(renderToStaticMarkup(<ContentAsset name={null} />)).toBe("");
  });

  it("renders nothing and warns for an unknown name", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);

    expect(renderToStaticMarkup(<ContentAsset name="Icon.Nope" />)).toBe("");
    expect(warn).toHaveBeenCalledExactlyOnceWith('Unknown asset "Icon.Nope"');
    warn.mockRestore();
  });
});
