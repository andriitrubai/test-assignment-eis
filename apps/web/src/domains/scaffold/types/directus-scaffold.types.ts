import type {
  AppFooterFragment,
  AppNavbarFragment,
  ScaffoldIconLinkFragment,
  ScaffoldLabeledLinkFragment,
  ScaffoldQuery,
  ScaffoldSocialLinkFragment,
} from "@/infra/directus/generated/graphql";

export type DirectusScaffoldResponse = ScaffoldQuery;

export type DirectusScaffoldSettings = NonNullable<ScaffoldQuery["settings"]>;

export type DirectusScaffoldLogo = DirectusScaffoldSettings["logo"];

export type DirectusScaffoldSocialLinks = DirectusScaffoldSettings["social_links"];

export type DirectusAppNavbar = AppNavbarFragment;

export type DirectusAppFooter = AppFooterFragment;

export type DirectusScaffoldLabeledLink = ScaffoldLabeledLinkFragment;

export type DirectusScaffoldIconLink = ScaffoldIconLinkFragment;

export type DirectusScaffoldSocialLink = ScaffoldSocialLinkFragment;

export type DirectusScaffoldIconLinkJunctions = AppFooterFragment["column1_links"];
