import { describe, expect, it } from "vitest";

import { toLanguageName } from "./app-navbar-language";

describe("toLanguageName", () => {
  it.each([
    ["et", "Eesti"],
    ["en", "English"],
    ["fi", "Suomi"],
    ["de", "Deutsch"],
  ])("names %s by its capitalized endonym", (locale, name) => {
    expect(toLanguageName(locale)).toBe(name);
  });
});
