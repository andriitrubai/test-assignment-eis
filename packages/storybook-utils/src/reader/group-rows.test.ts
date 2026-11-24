import { describe, expect, it } from "vitest";
import { groupRows } from "./group-rows";

const row = (path: string) => ({ segments: path.split(".") });

describe("groupRows", () => {
  it("groups by the leading path segments in first-seen order", () => {
    const groups = groupRows([row("white"), row("grey.900"), row("brand.bays.main"), row("grey.50")]);

    expect(groups.map((group) => [group.name, group.rows.length])).toEqual([
      ["white", 1],
      ["grey", 2],
      ["brand", 1],
    ]);
  });

  it("never uses the token's own name as a deeper group", () => {
    const groups = groupRows([row("grey.900"), row("brand.bays.main")], 2);

    expect(groups.map((group) => group.name)).toEqual(["grey", "brand.bays"]);
  });
});
