import { describe, expect, it } from "vitest";

import { parseBlock } from "../lib/parse-block";
import { siteBlockRegistry } from "../registry/site-block-registry";

import { directusBlockCollections, toBlocks } from "./directus-page-blocks.mapper";

import { toBlockKey } from "../lib/block-key";

import type {
  DirectusBlockMapperContext,
  DirectusPageBlock,
  DirectusPageBlocksResponse,
} from "../types/directus-page-blocks.types";

const context: DirectusBlockMapperContext = {
  locale: "et",
  resolvePagePath: (pageId, locale) => (pageId === "6" ? `/${locale}-path-of-6` : null),
  pageTrail: [],
};

const heroImage = { id: "f755613b-9954-4e3a-8580-aadad25713a7", width: 1122, height: 1402 };

const recordedHero: DirectusPageBlock = {
  id: "1",
  collection: "block_hero",
  item: {
    __typename: "block_hero",
    sup_title: "Ettevõtluse ja Innovatsiooni Sihtasutus",
    title: "Anname hoogu Eesti majandusele.",
    content:
      "<p>Aitame ettev&otilde;tetel areneda, laieneda v&auml;listurgudele ja kujundada paremat elukeskkonda.</p>",
    show_search_bar: true,
    image: heroImage,
    buttons: [],
  },
};

const recordedCardsGrid: DirectusPageBlock = {
  id: "2",
  collection: "block_cards_grid",
  item: {
    __typename: "block_cards_grid",
    title: "Viime ühiselt sinu eesmärgid ellu",
    items: [
      {
        title: "Kasvada\u2028ettevõttena",
        description: "Leia rahastust, eksperdinõu ja praktilist tuge oma ettevõtte kasvatamiseks.",
        image: { id: "0ef75a68-a3d7-4b92-bfc5-cc859eaabe00", width: 1122, height: 1402 },
        link: null,
      },
      {
        title: "Laieneda\u2028uutele turgudele",
        description: "Avasta ekspordivõimalusi ja loo kontakte rahvusvahelistel turgudel.\u2028",
        image: { id: "9ae5e392-8c7d-4644-a243-6522cffcb8f9", width: 1122, height: 1402 },
        link: null,
      },
    ],
  },
};

const recordedSplitBanner: DirectusPageBlock = {
  id: "3",
  collection: "block_split_banner",
  item: {
    __typename: "block_split_banner",
    direction: "ltr",
    split_banner_title: "Leiame koos sinu ettevõttele sobiva toe",
    content: "<p>V&otilde;ta meie meeskonnaga &uuml;hendust.</p>",
    image: { id: "eb3fb358-99a4-478d-8cba-9b84d1313942", width: 1122, height: 1402 },
    buttons: [
      {
        button_id: {
          label: "Võta ühendust",
          appearance: "secondary",
          icon_left: "Icon.Phone",
          icon_right: null,
          link: { type: "contact_us_popup", raw_url: null, page: null },
        },
      },
    ],
  },
};

const recordedCta: DirectusPageBlock = {
  id: "12",
  collection: "block_cta",
  item: {
    __typename: "block_cta",
    title: "Vajad abi?",
    content:
      "<p>Ei leidnud sobivat teenust? V&otilde;ta meiega &uuml;hendust ja aitame leida sinu ettev&otilde;tte vajadustele sobiva lahenduse.</p>",
    buttons: [
      {
        button_id: {
          label: "Võta ühendust",
          appearance: "secondary",
          icon_left: null,
          icon_right: null,
          link: { type: "contact_us_popup", raw_url: null, page: null },
        },
      },
      {
        button_id: {
          label: "627 9700",
          appearance: "primary",
          icon_left: "Icon.Phone",
          icon_right: null,
          link: { type: "phone", raw_url: "627 9700", page: null },
        },
      },
    ],
  },
};

const recordedSplitContent: DirectusPageBlock = {
  id: "15",
  collection: "block_split_content",
  item: {
    __typename: "block_split_content",
    title: "Nõuded nõustamis- ja arendustegevusele",
    content:
      "<ul>\n<li>H&otilde;lmab n&otilde;ustamist digitaliseerimise, automatiseerimise ja k&uuml;berturvalisuse teemadel.</li>\n</ul>",
  },
};

const recordedAttachments: DirectusPageBlock = {
  id: "14",
  collection: "block_attachments",
  item: {
    __typename: "block_attachments",
    title: "Dokumendid ja materjalid",
    content: "<p>Enne taotluse esitamist tutvuge dokumentidega.</p>",
    files: [
      {
        directus_files_id: {
          id: "8c915548-bf21-4794-854f-345df24312bb",
          title: "Laenukäenduse Tingimused",
          type: "application/pdf",
          filesize: "1406",
          created_on: "2026-11-26T17:28:32.670Z",
        },
      },
      {
        directus_files_id: {
          id: "7a54b40e-6c36-4e2a-982a-4aead8b96ef5",
          title: "Volikirja Näidis",
          type: "application/octet-stream",
          filesize: null,
          created_on: null,
        },
      },
      { directus_files_id: { id: "not-an-id", title: "Broken", type: null, filesize: "1", created_on: null } },
      { directus_files_id: null },
    ],
    links: [
      {
        labeled_link_id: {
          label: "Laenukäenduse taotlusvorm",
          link: { type: "raw_url", raw_url: "https://www.eis.ee", page: null },
        },
      },
      { labeled_link_id: { label: "Teenusleht", link: { type: "page", raw_url: null, page: { id: "6" } } } },
      { labeled_link_id: { label: "Laenukäenduse taotlusvorm", link: null } },
      { labeled_link_id: { label: "  ", link: null } },
      null,
    ],
  },
};

const recordedTabsFile = {
  id: "dacf3c01-94a3-4e79-8879-97122a712c48",
  title: "Digitaliseerimise Projektijuhtimise Check List",
  type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  filesize: "135168",
  created_on: "2026-11-26T17:28:32.670Z",
};

const recordedTabs: DirectusPageBlock = {
  id: "17",
  collection: "block_tabs",
  item: {
    __typename: "block_tabs",
    title: "Protsess",
    groups: [
      {
        id: "1",
        label: "Digitaliseerimise projektijuhtimine",
        blocks: [
          { item: { __typename: "block_tabs_text", content: "<p>Käesolevas videos käsitletakse projekte.</p>" } },
          {
            item: {
              __typename: "block_tabs_card",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=MJkmt4a4WQ8",
              title: null,
              description: null,
              cover: { id: "d73f21f9-616b-4e87-9d8a-67267f0bf90c", width: 1280, height: 720 },
              file: null,
              link: null,
            },
          },
          {
            item: {
              __typename: "block_tabs_card",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=2cqir4WMvz0",
              title: "Coffee People",
              description: "<p>Coffee People on hea näide.</p>",
              cover: null,
              file: null,
              link: {
                label: "Loe lugu",
                link: { type: "page", raw_url: null, page: { id: "6" } },
              },
            },
          },
          {
            item: {
              __typename: "block_tabs_card",
              type: "file",
              url: null,
              title: "Kontrollnimekiri.xlsx",
              description: null,
              cover: null,
              file: recordedTabsFile,
              link: null,
            },
          },
          {
            item: {
              __typename: "block_tabs_card",
              type: "youtube",
              url: "  ",
              title: null,
              description: null,
              cover: null,
              file: null,
              link: null,
            },
          },
          {
            item: {
              __typename: "block_tabs_files",
              title: null,
              content: null,
              files: [{ directus_files_id: recordedTabsFile }, { directus_files_id: null }],
            },
          },
          { item: { __typename: "block_tabs_files", title: "Õppematerjalid", content: null, files: [] } },
          { item: { __typename: "block_tabs_text", content: "  " } },
          { item: null },
          null,
        ],
      },
      {
        id: "8",
        label: "Kasulikud lingid",
        blocks: [
          {
            item: {
              __typename: "block_tabs_links",
              title: null,
              links: [
                {
                  labeled_link_id: {
                    label: "Riigihangete tugi",
                    link: { type: "raw_url", raw_url: "https://itl.ee/lepingud/", page: null },
                  },
                },
                { labeled_link_id: { label: " ", link: null } },
                null,
              ],
            },
          },
        ],
      },
      { id: "9", label: "  ", blocks: [] },
      null,
    ],
  },
};

const recordedContactForm: DirectusPageBlock = {
  id: "13",
  collection: "block_contact_form",
  item: {
    __typename: "block_contact_form",
    title: "Võta ühendust",
    content: "<p>Kirjuta ettev&otilde;tte nimi.</p>",
    form_title: "Kirjelda oma vajadust.",
    items: [
      {
        title: "Klienditeenindus",
        description: "Digitaliseerimise, automatiseerimise ja küberturvalisuse teemaline nõustamine.",
        links: [
          {
            link_with_icon_id: {
              label: "627 9700",
              icon_left: "Icon.Phone",
              icon_right: null,
              link: { type: "phone", raw_url: "627 9700", page: null },
            },
          },
          {
            link_with_icon_id: {
              label: "klienditeenindus@eis.ee",
              icon_left: null,
              icon_right: "Icon.ArrowRight",
              link: { type: "email", raw_url: "klienditeenindus@eis.ee", page: null },
            },
          },
          { link_with_icon_id: null },
          null,
        ],
      },
      null,
    ],
  },
};

const toResponse = (...blocks: DirectusPageBlock[]): DirectusPageBlocksResponse => {
  return { pages_translations: [{ pages_id: null, blocks }] };
};

describe("toBlocks", () => {
  it("maps the hero service block with the page trail and the service details of the page", () => {
    const response: DirectusPageBlocksResponse = {
      pages_translations: [
        {
          pages_id: { service_details: { service_type: "finding_financing", status: "open" } },
          blocks: [
            {
              id: "10",
              collection: "block_hero_service",
              item: {
                __typename: "block_hero_service",
                title: "Digitaliseerimise teekaardi toetus",
                content: "<p>Toetame ettev&otilde;tete digitaliseerimist.</p>",
                buttons: [
                  {
                    button_id: {
                      label: "Esita taotlus",
                      appearance: "primary",
                      icon_left: null,
                      icon_right: "Icon.LinkExternal",
                      link: null,
                    },
                  },
                ],
              },
            },
          ],
        },
      ],
    };
    const [heroService] = toBlocks(response, {
      ...context,
      pageTrail: [
        { title: "Ettevõte Eestis", href: "/" },
        { title: "Kasva ettevõttena", href: "/teenused" },
      ],
    });

    expect(heroService).toEqual({
      id: "10",
      key: "block-hero-service",
      data: {
        breadcrumbs: [
          { title: "Ettevõte Eestis", href: "/" },
          { title: "Kasva ettevõttena", href: "/teenused" },
        ],
        serviceType: "finding_financing",
        serviceStatus: "open",
        title: "Digitaliseerimise teekaardi toetus",
        content: "<p>Toetame ettev&otilde;tete digitaliseerimist.</p>",
        buttons: [
          {
            label: "Esita taotlus",
            appearance: "primary",
            iconLeft: null,
            iconRight: "Icon.LinkExternal",
            link: null,
          },
        ],
      },
    });
    expect(parseBlock(siteBlockRegistry, heroService as NonNullable<typeof heroService>).key).toBe(
      "block-hero-service",
    );
  });

  it("maps the hero service block without tags when the page has no or unknown service details", () => {
    const item = {
      __typename: "block_hero_service" as const,
      title: "Tark tellija",
      content: null,
      buttons: [],
    };
    const [withoutDetails] = toBlocks(toResponse({ id: "11", collection: "block_hero_service", item }), context);
    const [withUnknownDetails] = toBlocks(
      {
        pages_translations: [
          {
            pages_id: { service_details: { service_type: "grant", status: null } },
            blocks: [{ id: "12", collection: "block_hero_service", item }],
          },
        ],
      },
      context,
    );

    expect(withoutDetails?.data).toMatchObject({ serviceType: null, serviceStatus: null });
    expect(withUnknownDetails?.data).toMatchObject({ serviceType: null, serviceStatus: null });
  });
  it("maps the recorded homepage answer in the order of the page", () => {
    const blocks = toBlocks(toResponse(recordedHero, recordedCardsGrid), context);

    expect(blocks).toEqual([
      {
        id: "1",
        key: "block-hero",
        data: {
          supTitle: "Ettevõtluse ja Innovatsiooni Sihtasutus",
          title: "Anname hoogu Eesti majandusele.",
          content:
            "<p>Aitame ettev&otilde;tetel areneda, laieneda v&auml;listurgudele ja kujundada paremat elukeskkonda.</p>",
          image: { src: "/api/assets/f755613b-9954-4e3a-8580-aadad25713a7", width: 1122, height: 1402 },
          showSearchBar: true,
          buttons: [],
        },
      },
      {
        id: "2",
        key: "block-cards-grid",
        data: {
          title: "Viime ühiselt sinu eesmärgid ellu",
          items: [
            {
              title: "Kasvada\nettevõttena",
              description: "Leia rahastust, eksperdinõu ja praktilist tuge oma ettevõtte kasvatamiseks.",
              image: { src: "/api/assets/0ef75a68-a3d7-4b92-bfc5-cc859eaabe00", width: 1122, height: 1402 },
              link: null,
            },
            {
              title: "Laieneda\nuutele turgudele",
              description: "Avasta ekspordivõimalusi ja loo kontakte rahvusvahelistel turgudel.",
              image: { src: "/api/assets/9ae5e392-8c7d-4644-a243-6522cffcb8f9", width: 1122, height: 1402 },
              link: null,
            },
          ],
        },
      },
    ]);
  });

  it("maps the recorded split banner", () => {
    const [splitBanner] = toBlocks(toResponse(recordedSplitBanner), context);

    expect(splitBanner).toEqual({
      id: "3",
      key: "block-split-banner",
      data: {
        direction: "ltr",
        title: "Leiame koos sinu ettevõttele sobiva toe",
        content: "<p>V&otilde;ta meie meeskonnaga &uuml;hendust.</p>",
        image: { src: "/api/assets/eb3fb358-99a4-478d-8cba-9b84d1313942", width: 1122, height: 1402 },
        buttons: [
          {
            label: "Võta ühendust",
            appearance: "secondary",
            iconLeft: "Icon.Phone",
            iconRight: null,
            link: { type: "action", action: "contact-popup" },
          },
        ],
      },
    });
  });

  it("maps the recorded cta", () => {
    const [cta] = toBlocks(toResponse(recordedCta), context);

    expect(cta).toEqual({
      id: "12",
      key: "block-cta",
      data: {
        title: "Vajad abi?",
        content:
          "<p>Ei leidnud sobivat teenust? V&otilde;ta meiega &uuml;hendust ja aitame leida sinu ettev&otilde;tte vajadustele sobiva lahenduse.</p>",
        buttons: [
          {
            label: "Võta ühendust",
            appearance: "secondary",
            iconLeft: null,
            iconRight: null,
            link: { type: "action", action: "contact-popup" },
          },
          {
            label: "627 9700",
            appearance: "primary",
            iconLeft: "Icon.Phone",
            iconRight: null,
            link: { type: "phone", href: "tel:6279700" },
          },
        ],
      },
    });
  });

  it("maps the recorded contact form", () => {
    const [contactForm] = toBlocks(toResponse(recordedContactForm), context);

    expect(contactForm).toEqual({
      id: "13",
      key: "block-contact-form",
      data: {
        title: "Võta ühendust",
        content: "<p>Kirjuta ettev&otilde;tte nimi.</p>",
        formTitle: "Kirjelda oma vajadust.",
        items: [
          {
            title: "Klienditeenindus",
            description: "Digitaliseerimise, automatiseerimise ja küberturvalisuse teemaline nõustamine.",
            links: [
              {
                label: "627 9700",
                link: { type: "phone", href: "tel:6279700" },
                iconLeft: "Icon.Phone",
                iconRight: null,
              },
              {
                label: "klienditeenindus@eis.ee",
                link: { type: "email", href: "mailto:klienditeenindus@eis.ee" },
                iconLeft: null,
                iconRight: "Icon.ArrowRight",
              },
            ],
          },
        ],
      },
    });
  });

  it("maps the recorded split content", () => {
    const [splitContent] = toBlocks(toResponse(recordedSplitContent), context);

    expect(splitContent).toEqual({
      id: "15",
      key: "block-split-content",
      data: {
        title: "Nõuded nõustamis- ja arendustegevusele",
        content:
          "<ul>\n<li>H&otilde;lmab n&otilde;ustamist digitaliseerimise, automatiseerimise ja k&uuml;berturvalisuse teemadel.</li>\n</ul>",
      },
    });
  });

  it("maps the recorded attachments, files first, then links", () => {
    const [attachments] = toBlocks(toResponse(recordedAttachments), context);

    expect(attachments).toEqual({
      id: "14",
      key: "block-attachments",
      data: {
        title: "Dokumendid ja materjalid",
        content: "<p>Enne taotluse esitamist tutvuge dokumentidega.</p>",
        items: [
          {
            type: "file",
            name: "Laenukäenduse Tingimused",
            href: "/api/assets/8c915548-bf21-4794-854f-345df24312bb?download=true",
            format: "PDF",
            size: 1406,
            date: "2026-11-26T17:28:32.670Z",
          },
          {
            type: "file",
            name: "Volikirja Näidis",
            href: "/api/assets/7a54b40e-6c36-4e2a-982a-4aead8b96ef5?download=true",
            format: null,
            size: null,
            date: null,
          },
          { type: "link", label: "Laenukäenduse taotlusvorm", link: { type: "url", href: "https://www.eis.ee" } },
          { type: "link", label: "Teenusleht", link: { type: "page", href: "/et-path-of-6" } },
          { type: "link", label: "Laenukäenduse taotlusvorm", link: null },
        ],
      },
    });
  });

  it("maps the recorded tabs, keeping the group and item order", () => {
    const [tabs] = toBlocks(toResponse(recordedTabs), context);
    const file = {
      type: "file",
      name: "Digitaliseerimise Projektijuhtimise Check List",
      href: "/api/assets/dacf3c01-94a3-4e79-8879-97122a712c48?download=true",
      format: "XLSX",
      size: 135168,
      date: "2026-11-26T17:28:32.670Z",
    };

    expect(tabs).toEqual({
      id: "17",
      key: "block-tabs",
      data: {
        title: "Protsess",
        description: null,
        groups: [
          {
            id: "1",
            label: "Digitaliseerimise projektijuhtimine",
            items: [
              { type: "text", content: "<p>Käesolevas videos käsitletakse projekte.</p>" },
              {
                type: "video",
                url: "https://www.youtube.com/watch?v=MJkmt4a4WQ8",
                title: null,
                description: null,
                image: { src: "/api/assets/d73f21f9-616b-4e87-9d8a-67267f0bf90c", width: 1280, height: 720 },
                link: null,
              },
              {
                type: "video",
                url: "https://www.youtube.com/watch?v=2cqir4WMvz0",
                title: "Coffee People",
                description: "<p>Coffee People on hea näide.</p>",
                image: null,
                link: { label: "Loe lugu", link: { type: "page", href: "/et-path-of-6" } },
              },
              {
                type: "file",
                file: { ...file, name: "Kontrollnimekiri.xlsx" },
              },
              { type: "files", title: null, content: null, files: [file] },
            ],
          },
          {
            id: "8",
            label: "Kasulikud lingid",
            items: [
              {
                type: "links",
                title: null,
                links: [{ label: "Riigihangete tugi", link: { type: "url", href: "https://itl.ee/lepingud/" } }],
              },
            ],
          },
          { id: "9", label: null, items: [] },
        ],
      },
    });
  });

  it("maps an empty split content to null", () => {
    const [splitContent] = toBlocks(
      toResponse({
        id: "16",
        collection: "block_split_content",
        item: { __typename: "block_split_content", title: "Title", content: "  " },
      }),
      context,
    );

    expect(splitContent?.data).toEqual({ title: "Title", content: null });
  });

  it("gives data that the site registry accepts", () => {
    const blocks = toBlocks(
      toResponse(
        recordedHero,
        recordedCardsGrid,
        recordedSplitBanner,
        recordedCta,
        recordedSplitContent,
        recordedAttachments,
        recordedContactForm,
        recordedTabs,
      ),
      context,
    );

    expect(blocks.map((block) => parseBlock(siteBlockRegistry, block).key)).toEqual([
      "block-hero",
      "block-cards-grid",
      "block-split-banner",
      "block-cta",
      "block-split-content",
      "block-attachments",
      "block-contact-form",
      "block-tabs",
    ]);
  });

  it("maps buttons, links of each type and missing values", () => {
    const [hero] = toBlocks(
      toResponse({
        id: "9",
        collection: "block_hero",
        item: {
          __typename: "block_hero",
          sup_title: "  ",
          title: "Title",
          content: null,
          show_search_bar: null,
          image: null,
          buttons: [
            {
              button_id: {
                label: " Kasva ",
                appearance: "primary",
                icon_left: "",
                icon_right: "Icon.ArrowRight",
                link: { type: "page", raw_url: null, page: { id: "6" } },
              },
            },
            {
              button_id: {
                label: "Väline",
                appearance: "secondary",
                icon_left: null,
                icon_right: null,
                link: { type: "raw_url", raw_url: "https://eis.ee", page: null },
              },
            },
            {
              button_id: {
                label: "Kontakt",
                appearance: "secondary",
                icon_left: null,
                icon_right: null,
                link: { type: "contact_us_popup", raw_url: null, page: null },
              },
            },
            { button_id: null },
            null,
          ],
        },
      }),
      context,
    );

    expect(hero?.data).toEqual({
      supTitle: null,
      title: "Title",
      content: null,
      image: null,
      showSearchBar: false,
      buttons: [
        {
          label: "Kasva",
          appearance: "primary",
          iconLeft: null,
          iconRight: "Icon.ArrowRight",
          link: { type: "page", href: "/et-path-of-6" },
        },
        {
          label: "Väline",
          appearance: "secondary",
          iconLeft: null,
          iconRight: null,
          link: { type: "url", href: "https://eis.ee" },
        },
        {
          label: "Kontakt",
          appearance: "secondary",
          iconLeft: null,
          iconRight: null,
          link: { type: "action", action: "contact-popup" },
        },
      ],
    });
  });

  it("maps the recorded text cards block with its items and buttons", () => {
    const [textCards] = toBlocks(
      toResponse({
        id: "6",
        collection: "block_text_cards",
        item: {
          __typename: "block_text_cards",
          text_cards_title: "Teenused ja toetused",
          content: "<p>Tutvu rahastusv&otilde;imaluste ja teenustega.</p>",
          items: [
            { title: "Laenukäendus", description: "Käenduse summa kuni 25 mln €", link: null },
            {
              title: "Tark tellija",
              description: "Videod ja praktilised juhendid",
              link: { type: "page", raw_url: null, page: { id: "6" } },
            },
            null,
          ],
          buttons: [
            {
              button_id: {
                label: "Kõik teenused",
                appearance: "primary",
                icon_left: null,
                icon_right: null,
                link: null,
              },
            },
            { button_id: null },
          ],
        },
      }),
      context,
    );

    expect(textCards).toEqual({
      id: "6",
      key: "block-text-cards",
      data: {
        title: "Teenused ja toetused",
        content: "<p>Tutvu rahastusv&otilde;imaluste ja teenustega.</p>",
        items: [
          { title: "Laenukäendus", description: "Käenduse summa kuni 25 mln €", link: null },
          {
            title: "Tark tellija",
            description: "Videod ja praktilised juhendid",
            link: { type: "page", href: "/et-path-of-6" },
          },
        ],
        buttons: [{ label: "Kõik teenused", appearance: "primary", iconLeft: null, iconRight: null, link: null }],
      },
    });
    expect(parseBlock(siteBlockRegistry, textCards as NonNullable<typeof textCards>).key).toBe("block-text-cards");
  });

  it("maps the hero with numbers block with the page trail from the context", () => {
    const [heroWithNumbers] = toBlocks(
      toResponse({
        id: "9",
        collection: "block_hero_with_numbers",
        item: {
          __typename: "block_hero_with_numbers",
          title: "Kasva ettevõttena",
          content: "<p>Sea ambitsioonikaid eesmärke.</p>",
          image: null,
          buttons: [
            {
              button_id: {
                label: "Leia sobiv teenus",
                appearance: "primary",
                icon_left: null,
                icon_right: "Icon.ArrowDown",
                link: null,
              },
            },
          ],
          items: [{ title: "215", description: "Uut toodet turule toodud." }, null],
        },
      }),
      {
        ...context,
        pageTrail: [
          { title: "Ettevõte Eestis", href: "/" },
          { title: "Kasva ettevõttena", href: "/teenused" },
        ],
      },
    );

    expect(heroWithNumbers).toEqual({
      id: "9",
      key: "block-hero-with-numbers",
      data: {
        breadcrumbs: [
          { title: "Ettevõte Eestis", href: "/" },
          { title: "Kasva ettevõttena", href: "/teenused" },
        ],
        title: "Kasva ettevõttena",
        content: "<p>Sea ambitsioonikaid eesmärke.</p>",
        image: null,
        buttons: [
          {
            label: "Leia sobiv teenus",
            appearance: "primary",
            iconLeft: null,
            iconRight: "Icon.ArrowDown",
            link: null,
          },
        ],
        items: [{ title: "215", description: "Uut toodet turule toodud." }],
      },
    });
    expect(parseBlock(siteBlockRegistry, heroWithNumbers as NonNullable<typeof heroWithNumbers>).key).toBe(
      "block-hero-with-numbers",
    );
  });

  it("maps the recorded cards grid 2 block with its items", () => {
    const [cardsGrid2] = toBlocks(
      toResponse({
        id: "7",
        collection: "block_cards_grid2",
        item: {
          __typename: "block_cards_grid2",
          title: "Leia oma ettevõtte arengusuund.",
          content: "<p>Vali valdkond v&otilde;i leia teenus.</p>",
          columns_count: 4,
          items: [
            { title: "Digitaliseerimine", description: "Muuda oma ettevõte digitaalsemaks.", link: null },
            {
              title: "Finantseerimine",
              description: "Leia ettevõttele sobiv rahastus.",
              link: { type: "page", raw_url: null, page: { id: "6" } },
            },
            null,
          ],
        },
      }),
      context,
    );

    expect(cardsGrid2).toEqual({
      id: "7",
      key: "block-cards-grid2",
      data: {
        title: "Leia oma ettevõtte arengusuund.",
        content: "<p>Vali valdkond v&otilde;i leia teenus.</p>",
        columnsCount: 4,
        items: [
          { title: "Digitaliseerimine", description: "Muuda oma ettevõte digitaalsemaks.", link: null },
          {
            title: "Finantseerimine",
            description: "Leia ettevõttele sobiv rahastus.",
            link: { type: "page", href: "/et-path-of-6" },
          },
        ],
      },
    });
    expect(parseBlock(siteBlockRegistry, cardsGrid2 as NonNullable<typeof cardsGrid2>).key).toBe("block-cards-grid2");
  });

  it("maps a cards grid 2 block without a column count to three columns", () => {
    const [cardsGrid2] = toBlocks(
      toResponse({
        id: "8",
        collection: "block_cards_grid2",
        item: { __typename: "block_cards_grid2", title: "Goals", content: null, columns_count: null, items: null },
      }),
      context,
    );

    expect(cardsGrid2?.data).toEqual({ title: "Goals", content: null, columnsCount: 3, items: [] });
  });

  it("maps the recorded content block with its items and sidebar", () => {
    const [content] = toBlocks(
      toResponse({
        id: "21",
        collection: "block_content",
        item: {
          __typename: "block_content",
          title: "Kellele teenus sobib?",
          items: [
            {
              id: "30",
              item: {
                __typename: "block_content_item_rich",
                content: "<ol>\n<li>Eesti &auml;ri&uuml;hing, olenemata ettev&otilde;tte suurusest.</li>\n</ol>",
              },
            },
            {
              id: "31",
              item: {
                __typename: "block_content_item_rich_collapsible",
                title: "Millistele tegevusaladele teenus ei laiene?",
                content: null,
              },
            },
            {
              id: "32",
              item: {
                __typename: "block_content_item_alert",
                type: "info",
                content: "<p>Infotund toimus <strong>06.10.2025</strong>.</p>",
              },
            },
            { id: "33", item: null },
            null,
          ],
          sidebar_items: [
            {
              id: "40",
              item: { __typename: "block_content_sidebar_item_kv", title: "Suurim toetus", value: "35 000" },
            },
            {
              id: "41",
              item: {
                __typename: "block_content_sidebar_item_btn",
                description: null,
                button: {
                  label: "Esita taotlus",
                  appearance: "primary",
                  icon_left: null,
                  icon_right: "Icon.LinkExternal",
                  link: null,
                },
              },
            },
            { id: "42", item: { __typename: "block_content_sidebar_item_btn", description: "", button: null } },
          ],
        },
      }),
      context,
    );

    expect(content).toEqual({
      id: "21",
      key: "block-content",
      data: {
        title: "Kellele teenus sobib?",
        items: [
          {
            type: "rich",
            id: "30",
            content: "<ol>\n<li>Eesti &auml;ri&uuml;hing, olenemata ettev&otilde;tte suurusest.</li>\n</ol>",
          },
          { type: "richCollapsible", id: "31", title: "Millistele tegevusaladele teenus ei laiene?", content: null },
          {
            type: "alert",
            id: "32",
            alertType: "info",
            content: "<p>Infotund toimus <strong>06.10.2025</strong>.</p>",
          },
        ],
        sidebarItems: [
          { type: "keyValue", id: "40", title: "Suurim toetus", value: "35 000" },
          {
            type: "button",
            id: "41",
            button: {
              label: "Esita taotlus",
              appearance: "primary",
              iconLeft: null,
              iconRight: "Icon.LinkExternal",
              link: null,
            },
            description: null,
          },
          { type: "button", id: "42", button: null, description: null },
        ],
      },
    });
    expect(parseBlock(siteBlockRegistry, content as NonNullable<typeof content>).key).toBe("block-content");
  });

  it("maps a content block without items to empty lists", () => {
    const [content] = toBlocks(
      toResponse({
        id: "22",
        collection: "block_content",
        item: { __typename: "block_content", title: "Hea teada", items: null, sidebar_items: null },
      }),
      context,
    );

    expect(content?.data).toEqual({ title: "Hea teada", items: [], sidebarItems: [] });
  });

  it("maps a link with no target to no link", () => {
    const [cards] = toBlocks(
      toResponse({
        id: "3",
        collection: "block_cards_grid",
        item: {
          __typename: "block_cards_grid",
          title: "Goals",
          items: [
            { title: "A", description: "a", image: null, link: { type: "page", raw_url: null, page: { id: "404" } } },
            { title: "B", description: "b", image: null, link: { type: "page", raw_url: null, page: null } },
            { title: "C", description: "c", image: null, link: { type: "raw_url", raw_url: " ", page: null } },
            { title: "D", description: "d", image: null, link: { type: "service", raw_url: null, page: null } },
            { title: "E", description: "e", image: { id: "not-a-uuid", width: 1, height: 1 }, link: null },
            null,
          ],
        },
      }),
      context,
    );

    expect(cards?.data).toEqual({
      title: "Goals",
      items: ["A", "B", "C", "D", "E"].map((title) => ({
        title,
        description: title.toLowerCase(),
        image: null,
        link: null,
      })),
    });
  });

  it("maps the list image block, its direction and missing values", () => {
    const [listImage, fallback] = toBlocks(
      toResponse(
        {
          id: "6",
          collection: "block_list_image",
          item: {
            __typename: "block_list_image",
            list_image_title: "Toetame Eesti ettevõtete kasvu",
            content_1: "<p>EIS aitab ettev&otilde;tetel oma eesm&auml;rke ellu viia.</p>",
            content_2: " ",
            direction: "rtl",
            image: { id: "659f7154-41e5-4641-9e65-305e9157733c", width: 1200, height: 1200 },
            items: [
              {
                title: "2+ mld",
                description: "Meie teenuste abil loodud lisandväärtust",
                icon: "Pictogram.Briefcase1",
              },
              { title: "147", description: "Riiki, kuhu meie kliendid ekspordivad", icon: null },
              null,
            ],
          },
        },
        {
          id: "7",
          collection: "block_list_image",
          item: {
            __typename: "block_list_image",
            list_image_title: "Title",
            content_1: null,
            content_2: null,
            direction: null,
            image: null,
            items: null,
          },
        },
      ),
      context,
    );

    expect(listImage?.key).toBe("block-list-image");
    expect(listImage?.data).toEqual({
      title: "Toetame Eesti ettevõtete kasvu",
      content1: "<p>EIS aitab ettev&otilde;tetel oma eesm&auml;rke ellu viia.</p>",
      content2: null,
      direction: "rtl",
      image: { src: "/api/assets/659f7154-41e5-4641-9e65-305e9157733c", width: 1200, height: 1200 },
      items: [
        { title: "2+ mld", description: "Meie teenuste abil loodud lisandväärtust", icon: "Pictogram.Briefcase1" },
        { title: "147", description: "Riiki, kuhu meie kliendid ekspordivad", icon: null },
      ],
    });
    expect(fallback?.data).toEqual({
      title: "Title",
      content1: null,
      content2: null,
      direction: "ltr",
      image: null,
      items: [],
    });
  });

  it("passes invalid values on, so that the schema reports them", () => {
    const blocks = toBlocks(
      toResponse({ ...recordedHero, item: { ...recordedHero.item, __typename: "block_hero", title: null } as never }),
      context,
    );
    const [hero] = blocks;

    expect(hero).toBeDefined();
    expect(hero?.data).toMatchObject({ title: null });
    expect(() => blocks.map((block) => parseBlock(siteBlockRegistry, block))).toThrow(
      'The block "block-hero" (id 1) has invalid data. title: ',
    );
  });

  it("skips a block without a mapper, a junction without an item and an empty junction", () => {
    const blocks = toBlocks(
      toResponse(
        { id: "4", collection: "block_unknown", item: { __typename: "block_unknown" } } as never,
        { id: "5", collection: "block_hero", item: null },
        null as never,
        recordedHero,
      ),
      context,
    );

    expect(blocks.map((block) => block.id)).toEqual(["1"]);
  });

  it("gives no block when the page has no translation in the answer", () => {
    expect(toBlocks({ pages_translations: [] }, context)).toEqual([]);
  });
});

describe("directusBlockCollections", () => {
  it("names the same blocks as the site registry", () => {
    expect(directusBlockCollections.map(toBlockKey).sort()).toEqual([...siteBlockRegistry.keys].sort());
  });
});
