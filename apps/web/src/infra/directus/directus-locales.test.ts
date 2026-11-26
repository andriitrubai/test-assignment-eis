import { describe, expect, it } from "vitest";

import { routing } from "@/infra/routing";

import { fromDirectusLocale, toDirectusLocale } from "./directus-locales";

describe("Directus locale map", () => {
  it("maps the site locales to the Directus language codes", () => {
    expect(toDirectusLocale("et")).toBe("et-EE");
    expect(toDirectusLocale("en")).toBe("en-US");
  });

  it("maps every site locale back to itself", () => {
    for (const locale of routing.locales) {
      expect(fromDirectusLocale(toDirectusLocale(locale))).toBe(locale);
    }
  });

  it("returns null for an unknown or missing code", () => {
    expect(fromDirectusLocale("ru-RU")).toBeNull();
    expect(fromDirectusLocale("et")).toBeNull();
    expect(fromDirectusLocale(null)).toBeNull();
    expect(fromDirectusLocale(undefined)).toBeNull();
  });
});
