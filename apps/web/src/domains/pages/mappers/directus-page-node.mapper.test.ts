import { describe, expect, it } from "vitest";

import { toPageNodes } from "./directus-page-node.mapper";

import type { DirectusPagesResponse } from "../types/directus-pages.types";

const toData = (pages: DirectusPagesResponse["pages"]): DirectusPagesResponse => ({ pages });

describe("toPageNodes", () => {
  it("maps a page with its translations by site locale", () => {
    const [node] = toPageNodes(
      toData([
        {
          id: "2",
          use_as_homepage: null,
          date_created: "2026-11-24T23:54:28.807Z",
          date_updated: "2026-11-25T15:14:20.811Z",
          parent: { id: "1" },
          translations: [
            { slug: "teenused", title: "Teenused", languages_code: { code: "et-EE" } },
            { slug: "services", title: "Services", languages_code: { code: "en-US" } },
          ],
        },
      ]),
    );

    expect(node).toEqual({
      id: "2",
      parentId: "1",
      isHomepage: false,
      updatedAt: "2026-11-25T15:14:20.811Z",
      translations: {
        et: { title: "Teenused", slug: "teenused" },
        en: { title: "Services", slug: "services" },
      },
    });
  });

  it("marks the homepage and a page without a parent", () => {
    const [node] = toPageNodes(
      toData([
        { id: "1", use_as_homepage: true, date_created: null, date_updated: null, parent: null, translations: [] },
      ]),
    );

    expect(node).toMatchObject({ isHomepage: true, parentId: null, translations: {} });
  });

  it("skips empty entries and translations in an unknown language", () => {
    const [node] = toPageNodes(
      toData([
        {
          id: "1",
          use_as_homepage: false,
          date_created: null,
          date_updated: null,
          parent: null,
          translations: [
            null,
            { slug: "ru", title: "RU", languages_code: { code: "ru-RU" } },
            { slug: "x", title: "X", languages_code: null },
          ],
        },
      ]),
    );

    expect(node?.translations).toEqual({});
  });

  it("keeps the first translation of a language", () => {
    const [node] = toPageNodes(
      toData([
        {
          id: "1",
          use_as_homepage: false,
          date_created: null,
          date_updated: null,
          parent: null,
          translations: [
            { slug: "first", title: "First", languages_code: { code: "en-US" } },
            { slug: "second", title: "Second", languages_code: { code: "en-US" } },
          ],
        },
      ]),
    );

    expect(node?.translations.en?.slug).toBe("first");
  });

  it("trims slashes of a slug and treats an empty slug as missing", () => {
    const [node] = toPageNodes(
      toData([
        {
          id: "1",
          use_as_homepage: false,
          date_created: null,
          date_updated: null,
          parent: null,
          translations: [
            { slug: "/about/", title: "About", languages_code: { code: "en-US" } },
            { slug: "  ", title: "Meist", languages_code: { code: "et-EE" } },
          ],
        },
      ]),
    );

    expect(node?.translations.en?.slug).toBe("about");
    expect(node?.translations.et?.slug).toBeNull();
  });

  it("falls back to the slug for a missing title", () => {
    const [node] = toPageNodes(
      toData([
        {
          id: "1",
          use_as_homepage: false,
          date_created: null,
          date_updated: null,
          parent: null,
          translations: [{ slug: "about", title: null, languages_code: { code: "en-US" } }],
        },
      ]),
    );

    expect(node?.translations.en?.title).toBe("about");
  });

  it("returns no nodes when the translations field is null", () => {
    const [node] = toPageNodes(
      toData([
        { id: "1", use_as_homepage: false, date_created: null, date_updated: null, parent: null, translations: null },
      ]),
    );

    expect(node?.translations).toEqual({});
  });

  it("takes the update date and falls back to the creation date", () => {
    const base = { use_as_homepage: false, parent: null, translations: [] };
    const nodes = toPageNodes(
      toData([
        { ...base, id: "1", date_created: "2026-11-01T10:00:00.000Z", date_updated: "2026-11-02T10:00:00.000Z" },
        { ...base, id: "2", date_created: "2026-11-01T10:00:00.000Z", date_updated: null },
        { ...base, id: "3", date_created: null, date_updated: "not a date" },
      ]),
    );

    expect(nodes.map((node) => node.updatedAt)).toEqual(["2026-11-02T10:00:00.000Z", "2026-11-01T10:00:00.000Z", null]);
  });
});
