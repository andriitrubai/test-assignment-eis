import type {
  AppFooterFragment,
  AppNavbarFragment,
  AppIconLinkFragment,
  AppLabeledLinkFragment,
  AppSettingsQuery,
  AppSocialLinkFragment,
} from "@/infra/directus/generated/graphql";

export type DirectusAppSettingsResponse = AppSettingsQuery;

export type DirectusAppSettings = NonNullable<AppSettingsQuery["settings"]>;

export type DirectusAppLogo = DirectusAppSettings["logo"];

export type DirectusAppSocialLinks = DirectusAppSettings["social_links"];

export type DirectusAppNavbar = AppNavbarFragment;

export type DirectusAppFooter = AppFooterFragment;

export type DirectusAppLabeledLink = AppLabeledLinkFragment;

export type DirectusAppIconLink = AppIconLinkFragment;

export type DirectusAppSocialLink = AppSocialLinkFragment;

export type DirectusAppIconLinkJunctions = AppFooterFragment["column1_links"];
