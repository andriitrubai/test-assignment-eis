import { describe, expect, it } from "vitest";

import { AppSettingsError } from "../errors/app-settings.error";
import { appSettingsMocks } from "../schemas/app-settings.mock";

import { findAppSettingsError, parseAppSettings } from "./parse-app-settings";

describe("parseAppSettings", () => {
  it("returns the parsed data of valid app settings", () => {
    expect(parseAppSettings(appSettingsMocks.full, "et")).toEqual(appSettingsMocks.full);
  });

  it("drops the fields the schema does not name", () => {
    expect(parseAppSettings({ ...appSettingsMocks.minimal, seo: {} }, "et")).toEqual(appSettingsMocks.minimal);
  });

  it("throws a AppSettingsError with the locale and the path of every issue", () => {
    const value = {
      navbar: { ...appSettingsMocks.minimal.navbar, directions: [{ id: "1", label: "", action: null, items: [] }] },
      footer: null,
    };

    const error = findAppSettingsError(value, "en");

    expect(error).toBeInstanceOf(AppSettingsError);
    expect(error?.locale).toBe("en");
    expect(error?.issues.map((issue) => issue.path)).toEqual(["navbar.directions.0.label", "footer"]);
    expect(error?.message).toMatch(
      /^The app settings of the locale "en" has invalid data\. navbar\.directions\.0\.label: /,
    );
  });

  it("names the root when the whole value is wrong", () => {
    expect(findAppSettingsError(null, "et")?.issues).toEqual([{ path: "(root)", message: expect.any(String) }]);
  });
});

describe("findAppSettingsError", () => {
  it("gives null for valid app settings", () => {
    expect(findAppSettingsError(appSettingsMocks.full, "et")).toBeNull();
  });
});
