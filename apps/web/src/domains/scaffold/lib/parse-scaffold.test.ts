import { describe, expect, it } from "vitest";

import { ScaffoldError } from "../errors/scaffold.error";
import { scaffoldMocks } from "../scaffold.mock";

import { findScaffoldError, parseScaffold } from "./parse-scaffold";

describe("parseScaffold", () => {
  it("returns the parsed data of a valid scaffold", () => {
    expect(parseScaffold(scaffoldMocks.full, "et")).toEqual(scaffoldMocks.full);
  });

  it("drops the fields the schema does not name", () => {
    expect(parseScaffold({ ...scaffoldMocks.minimal, seo: {} }, "et")).toEqual(scaffoldMocks.minimal);
  });

  it("throws a ScaffoldError with the locale and the path of every issue", () => {
    const value = {
      navbar: { ...scaffoldMocks.minimal.navbar, directions: [{ id: "1", label: "", action: null, items: [] }] },
      footer: null,
    };

    const error = findScaffoldError(value, "en");

    expect(error).toBeInstanceOf(ScaffoldError);
    expect(error?.locale).toBe("en");
    expect(error?.issues.map((issue) => issue.path)).toEqual(["navbar.directions.0.label", "footer"]);
    expect(error?.message).toMatch(
      /^The scaffold of the locale "en" has invalid data\. navbar\.directions\.0\.label: /,
    );
  });

  it("names the root when the whole value is wrong", () => {
    expect(findScaffoldError(null, "et")?.issues).toEqual([{ path: "(root)", message: expect.any(String) }]);
  });
});

describe("findScaffoldError", () => {
  it("gives null for a valid scaffold", () => {
    expect(findScaffoldError(scaffoldMocks.full, "et")).toBeNull();
  });
});
