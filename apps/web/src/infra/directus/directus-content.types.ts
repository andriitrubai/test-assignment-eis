import type { ContentButtonFragment, ContentImageFragment, ContentLinkFragment } from "./generated/graphql";
import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

export type DirectusContentImage = ContentImageFragment;

export type DirectusContentLink = ContentLinkFragment;

export type DirectusContentButton = ContentButtonFragment;

export type DirectusContentMapperContext = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
};
