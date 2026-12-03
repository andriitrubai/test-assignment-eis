/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable spellcheck/spell-checker */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck because it's generated file

export type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | {
      [key: string]: Json;
    };

export interface AbstractLinkEntity {
  id: number;
  page: number | PagesEntity | null;
  raw_url: string | null;
  type: string | null;
}

export interface AiPromptsEntity {
  date_created: string | null;
  date_updated: string | null;
  description: string | null;
  id: string;
  messages: Json | null;
  name: string | null;
  sort: number | null;
  status: string | null;
  system_prompt: string | null;
  user_created: string | DirectusUsersEntity | null;
  user_updated: string | DirectusUsersEntity | null;
}

export interface BlockAttachmentsEntity {
  content: string | null;
  files: number[] | BlockAttachmentsFilesEntity[];
  id: number;
  links: number[] | BlockAttachmentsLabeledLinkEntity[];
  title: string;
}

export interface BlockAttachmentsFilesEntity {
  block_attachments_id: number | BlockAttachmentsEntity | null;
  directus_files_id: string | DirectusFilesEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockAttachmentsLabeledLinkEntity {
  block_attachments_id: number | BlockAttachmentsEntity | null;
  id: number;
  labeled_link_id: number | LabeledLinkEntity | null;
  sort: number | null;
}

export interface BlockCardsGridEntity {
  id: number;
  items: number[] | BlockCardsGridItemEntity[];
  title: string;
}

export interface BlockCardsGridItemEntity {
  block_cards_grid_id: number | BlockCardsGridEntity | null;
  description: string;
  id: number;
  image: string | DirectusFilesEntity | null;
  link: number | AbstractLinkEntity | null;
  sort: number | null;
  title: string;
}

export interface BlockCardsGrid2Entity {
  columns_count: number | null;
  content: string | null;
  id: number;
  items: number[] | BlockCardsGrid2ItemEntity[];
  title: string;
}

export interface BlockCardsGrid2ItemEntity {
  block_cards_grid2_id: number | BlockCardsGrid2Entity | null;
  description: string;
  icon: string | null;
  id: number;
  link: number | AbstractLinkEntity | null;
  sort: number | null;
  title: string;
}

export interface BlockContactFormEntity {
  content: string | null;
  form_title: string | null;
  id: number;
  items: number[] | BlockContactFormItemEntity[];
  title: string;
}

export interface BlockContactFormItemEntity {
  block_contact_form_id: number | BlockContactFormEntity | null;
  description: string;
  id: number;
  links: number[] | BlockContactFormItemLinkWithIconEntity[];
  sort: number | null;
  title: string;
}

export interface BlockContactFormItemLinkWithIconEntity {
  block_contact_form_item_id: number | BlockContactFormItemEntity | null;
  id: number;
  link_with_icon_id: number | LinkWithIconEntity | null;
  sort: number | null;
}

export interface BlockContentEntity {
  id: number;
  items: number[] | BlockContentItemsEntity[];
  sidebar_items: number[] | BlockContentSidebarItemsEntity[];
  title: string;
}

export interface BlockContentItemAlertEntity {
  content: string | null;
  id: number;
  type: string | null;
}

export interface BlockContentItemRichEntity {
  content: string | null;
  id: number;
}

export interface BlockContentItemRichCollapsibleEntity {
  content: string | null;
  id: number;
  title: string;
}

export interface BlockContentItemsEntity {
  block_content_id: number | BlockContentEntity | null;
  collection: string | null;
  id: number;
  item: string | BlockContentItemRichEntity | BlockContentItemRichCollapsibleEntity | BlockContentItemAlertEntity | null;
  sort: number | null;
}

export interface BlockContentSidebarItemBtnEntity {
  button: number | ButtonEntity | null;
  description: string | null;
  id: number;
}

export interface BlockContentSidebarItemKvEntity {
  id: number;
  title: string;
  value: string;
}

export interface BlockContentSidebarItemsEntity {
  block_content_id: number | BlockContentEntity | null;
  collection: string | null;
  id: number;
  item: string | BlockContentSidebarItemKvEntity | BlockContentSidebarItemBtnEntity | null;
  sort: number | null;
}

export interface BlockCtaEntity {
  buttons: number[] | BlockCtaButtonEntity[];
  content: string | null;
  id: number;
  title: string;
}

export interface BlockCtaButtonEntity {
  block_cta_id: number | BlockCtaEntity | null;
  button_id: number | ButtonEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockHeroEntity {
  buttons: number[] | BlockHeroButtonEntity[];
  content: string | null;
  id: number;
  image: string | DirectusFilesEntity | null;
  show_search_bar: boolean | null;
  sup_title: string | null;
  title: string;
}

export interface BlockHeroButtonEntity {
  block_hero_id: number | BlockHeroEntity | null;
  button_id: number | ButtonEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockHeroServiceEntity {
  buttons: number[] | BlockHeroServiceButtonEntity[];
  content: string | null;
  id: number;
  title: string;
}

export interface BlockHeroServiceButtonEntity {
  block_hero_service_id: number | BlockHeroServiceEntity | null;
  button_id: number | ButtonEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockHeroWithNumbersEntity {
  buttons: number[] | BlockHeroWithNumbersButtonEntity[];
  content: string | null;
  id: number;
  image: string | DirectusFilesEntity | null;
  items: number[] | BlockHeroWithNumbersItemEntity[];
  title: string;
}

export interface BlockHeroWithNumbersButtonEntity {
  block_hero_with_numbers_id: number | BlockHeroWithNumbersEntity | null;
  button_id: number | ButtonEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockHeroWithNumbersItemEntity {
  block_hero_with_numbers_id: number | BlockHeroWithNumbersEntity | null;
  description: string;
  id: number;
  sort: number | null;
  title: string;
}

export interface BlockListImageEntity {
  content_1: string | null;
  content_2: string | null;
  direction: string;
  id: number;
  image: string | DirectusFilesEntity | null;
  items: number[] | BlockListImageItemEntity[];
  title: string;
}

export interface BlockListImageItemEntity {
  block_list_image_id: number | BlockListImageEntity | null;
  description: string;
  icon: string | null;
  id: number;
  sort: number | null;
  title: string;
}

export interface BlockServicesCatalogEntity {
  content: string | null;
  id: number;
  title: string;
}

export interface BlockSplitBannerEntity {
  buttons: number[] | BlockSplitBannerButtonEntity[];
  content: string | null;
  direction: string;
  id: number;
  image: string | DirectusFilesEntity | null;
  title: string;
}

export interface BlockSplitBannerButtonEntity {
  block_split_banner_id: number | BlockSplitBannerEntity | null;
  button_id: number | ButtonEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockSplitContentEntity {
  content: string | null;
  id: number;
  title: string;
}

export interface BlockTabsEntity {
  groups: number[] | BlockTabsGroupEntity[];
  id: number;
  title: string;
}

export interface BlockTabsCardEntity {
  cover: string | DirectusFilesEntity | null;
  description: string | null;
  file: string | DirectusFilesEntity | null;
  id: number;
  link: number | LabeledLinkEntity | null;
  title: string | null;
  type: string;
  url: string | null;
}

export interface BlockTabsFilesEntity {
  content: string | null;
  files: number[] | BlockTabsFilesFilesEntity[];
  id: number;
  title: string | null;
}

export interface BlockTabsFilesFilesEntity {
  block_tabs_files_id: number | BlockTabsFilesEntity | null;
  directus_files_id: string | DirectusFilesEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockTabsGroupEntity {
  block_tabs_id: number | BlockTabsEntity | null;
  blocks: number[] | BlockTabsGroupBlocksEntity[];
  id: number;
  label: string | null;
  sort: number | null;
}

export interface BlockTabsGroupBlocksEntity {
  block_tabs_group_id: number | BlockTabsGroupEntity | null;
  collection: string | null;
  id: number;
  item: string | BlockTabsTextEntity | BlockTabsCardEntity | BlockTabsLinksEntity | BlockTabsFilesEntity | null;
  sort: number | null;
}

export interface BlockTabsLinksEntity {
  id: number;
  links: number[] | BlockTabsLinksLabeledLinkEntity[];
  title: string | null;
}

export interface BlockTabsLinksLabeledLinkEntity {
  block_tabs_links_id: number | BlockTabsLinksEntity | null;
  id: number;
  labeled_link_id: number | LabeledLinkEntity | null;
  sort: number | null;
}

export interface BlockTabsTextEntity {
  content: string | null;
  id: number;
}

export interface BlockTextCardsEntity {
  buttons: number[] | BlockTextCardsButtonEntity[];
  content: string | null;
  id: number;
  items: number[] | BlockTextCardsItemEntity[];
  title: string;
}

export interface BlockTextCardsButtonEntity {
  block_text_cards_id: number | BlockTextCardsEntity | null;
  button_id: number | ButtonEntity | null;
  id: number;
  sort: number | null;
}

export interface BlockTextCardsItemEntity {
  block_text_cards_id: number | BlockTextCardsEntity | null;
  description: string;
  id: number;
  link: number | AbstractLinkEntity | null;
  sort: number | null;
  title: string;
}

export interface ButtonEntity {
  appearance: string | null;
  icon_left: string | null;
  icon_right: string | null;
  id: number;
  label: string | null;
  link: number | AbstractLinkEntity | null;
}

export interface ContactRequestsEntity {
  company_name: string | null;
  consent: boolean | null;
  consent_text: string | null;
  date_created: string | null;
  date_updated: string | null;
  email: string | null;
  id: number;
  message: string | null;
  name: string | null;
  phone: string | null;
  retention_until: string | null;
}

export interface DirectusAccessEntity {
  id: string;
  policy: string | DirectusPoliciesEntity;
  role: string | DirectusRolesEntity | null;
  sort: number | null;
  user: string | DirectusUsersEntity | null;
}

export interface DirectusActivityEntity {
  action: string;
  collection: string;
  id: number;
  ip: string | null;
  item: string;
  origin: string | null;
  revisions: number[] | DirectusRevisionsEntity[];
  timestamp: string;
  user: string | DirectusUsersEntity | null;
  user_agent: string | null;
}

export interface DirectusCollectionsEntity {
  accountability: string | null;
  archive_app_filter: boolean;
  archive_field: string | null;
  archive_value: string | null;
  collapse: string;
  collection: string;
  color: string | null;
  display_template: string | null;
  group: string | DirectusCollectionsEntity | null;
  hidden: boolean;
  icon: string | null;
  item_duplication_fields: Json | null;
  note: string | null;
  preview_url: string | null;
  singleton: boolean;
  sort: number | null;
  sort_field: string | null;
  translations: Json | null;
  unarchive_value: string | null;
  versioning: boolean;
}

export interface DirectusCommentsEntity {
  collection: string | DirectusCollectionsEntity;
  comment: string;
  date_created: string | null;
  date_updated: string | null;
  id: string;
  item: string;
  user_created: string | DirectusUsersEntity | null;
  user_updated: string | DirectusUsersEntity | null;
}

export interface DirectusDashboardsEntity {
  color: string | null;
  date_created: string | null;
  icon: string;
  id: string;
  name: string;
  note: string | null;
  panels: string[] | DirectusPanelsEntity[];
  user_created: string | DirectusUsersEntity | null;
}

export interface DirectusExtensionsEntity {
  bundle: string | null;
  enabled: boolean;
  folder: string;
  id: string;
  source: string;
}

export interface DirectusFieldsEntity {
  collection: string | DirectusCollectionsEntity;
  conditions: Json | null;
  display: string | null;
  display_options: Json | null;
  field: string;
  group: string | DirectusFieldsEntity | null;
  hidden: boolean;
  id: number;
  interface: string | null;
  note: string | null;
  options: Json | null;
  readonly: boolean;
  required: boolean | null;
  searchable: boolean;
  sort: number | null;
  special: any | null;
  translations: Json | null;
  validation: Json | null;
  validation_message: string | null;
  width: string | null;
}

export interface DirectusFilesEntity {
  charset: string | null;
  created_on: string;
  description: string | null;
  duration: number | null;
  embed: string | null;
  filename_disk: string | null;
  filename_download: string;
  filesize: number | null;
  focal_point_x: number | null;
  focal_point_y: number | null;
  folder: string | DirectusFoldersEntity | null;
  height: number | null;
  id: string;
  location: string | null;
  metadata: Json | null;
  modified_by: string | DirectusUsersEntity | null;
  modified_on: string;
  storage: string;
  tags: Json | null;
  title: string | null;
  tus_data: Json | null;
  tus_id: string | null;
  type: string | null;
  uploaded_by: string | DirectusUsersEntity | null;
  uploaded_on: string | null;
  width: number | null;
}

export interface DirectusFlowsEntity {
  accountability: string | null;
  color: string | null;
  date_created: string | null;
  description: string | null;
  icon: string | null;
  id: string;
  name: string;
  operation: string | DirectusOperationsEntity | null;
  operations: string[] | DirectusOperationsEntity[];
  options: Json | null;
  status: string;
  trigger: string | null;
  user_created: string | DirectusUsersEntity | null;
}

export interface DirectusFoldersEntity {
  id: string;
  name: string;
  parent: string | DirectusFoldersEntity | null;
}

export interface DirectusMigrationsEntity {
  name: string;
  timestamp: string | null;
  version: string;
}

export interface DirectusNotificationsEntity {
  collection: string | null;
  id: number;
  item: string | null;
  message: string | null;
  recipient: string | DirectusUsersEntity;
  sender: string | DirectusUsersEntity | null;
  status: string | null;
  subject: string;
  timestamp: string | null;
}

export interface DirectusOperationsEntity {
  date_created: string | null;
  flow: string | DirectusFlowsEntity;
  id: string;
  key: string;
  name: string | null;
  options: Json | null;
  position_x: number;
  position_y: number;
  reject: string | DirectusOperationsEntity | null;
  resolve: string | DirectusOperationsEntity | null;
  type: string;
  user_created: string | DirectusUsersEntity | null;
}

export interface DirectusPanelsEntity {
  color: string | null;
  dashboard: string | DirectusDashboardsEntity;
  date_created: string | null;
  height: number;
  icon: string | null;
  id: string;
  name: string | null;
  note: string | null;
  options: Json | null;
  position_x: number;
  position_y: number;
  show_header: boolean;
  type: string;
  user_created: string | DirectusUsersEntity | null;
  width: number;
}

export interface DirectusPermissionsEntity {
  action: string;
  collection: string;
  fields: any | null;
  id: number;
  permissions: Json | null;
  policy: string | DirectusPoliciesEntity;
  presets: Json | null;
  validation: Json | null;
}

export interface DirectusPoliciesEntity {
  admin_access: boolean;
  app_access: boolean;
  description: string | null;
  enforce_tfa: boolean;
  icon: string;
  id: string;
  ip_access: any | null;
  name: string;
  permissions: number[] | DirectusPermissionsEntity[];
  roles: string[] | DirectusAccessEntity[];
  users: string[] | DirectusAccessEntity[];
}

export interface DirectusPresetsEntity {
  bookmark: string | null;
  collection: string | null;
  color: string | null;
  filter: Json | null;
  icon: string | null;
  id: number;
  layout: string | null;
  layout_options: Json | null;
  layout_query: Json | null;
  refresh_interval: number | null;
  role: string | DirectusRolesEntity | null;
  search: string | null;
  user: string | DirectusUsersEntity | null;
}

export interface DirectusRelationsEntity {
  id: number;
  junction_field: string | null;
  many_collection: string;
  many_field: string;
  one_allowed_collections: any | null;
  one_collection: string | null;
  one_collection_field: string | null;
  one_deselect_action: string;
  one_field: string | null;
  sort_field: string | null;
}

export interface DirectusRevisionsEntity {
  activity: number | DirectusActivityEntity;
  collection: string;
  data: Json | null;
  delta: Json | null;
  id: number;
  item: string;
  parent: number | DirectusRevisionsEntity | null;
  version: string | DirectusVersionsEntity | null;
}

export interface DirectusRolesEntity {
  children: string[] | DirectusRolesEntity[];
  description: string | null;
  icon: string;
  id: string;
  name: string;
  parent: string | DirectusRolesEntity | null;
  policies: string[] | DirectusAccessEntity[];
  users: string[] | DirectusUsersEntity[];
}

export interface DirectusSessionsEntity {
  expires: string;
  ip: string | null;
  next_token: string | null;
  origin: string | null;
  share: string | DirectusSharesEntity | null;
  token: string;
  user: string | DirectusUsersEntity | null;
  user_agent: string | null;
}

export interface DirectusSettingsEntity {
  auth_login_attempts: number | null;
  auth_password_policy: string | null;
  basemaps: Json | null;
  custom_aspect_ratios: Json | null;
  custom_css: string | null;
  default_appearance: string;
  default_language: string;
  default_theme_dark: string | null;
  default_theme_light: string | null;
  id: number;
  mapbox_key: string | null;
  mcp_allow_deletes: boolean;
  mcp_enabled: boolean;
  mcp_prompts_collection: string | null;
  mcp_system_prompt: string | null;
  mcp_system_prompt_enabled: boolean;
  module_bar: Json | null;
  org_name: string | null;
  product_updates: boolean | null;
  project_color: string;
  project_descriptor: string | null;
  project_id: string | null;
  project_logo: string | DirectusFilesEntity | null;
  project_name: string;
  project_owner: string | null;
  project_status: string | null;
  project_url: string | null;
  project_usage: string | null;
  public_background: string | DirectusFilesEntity | null;
  public_favicon: string | DirectusFilesEntity | null;
  public_foreground: string | DirectusFilesEntity | null;
  public_note: string | null;
  public_registration: boolean;
  public_registration_email_filter: Json | null;
  public_registration_role: string | DirectusRolesEntity | null;
  public_registration_verify_email: boolean;
  report_bug_url: string | null;
  report_error_url: string | null;
  report_feature_url: string | null;
  storage_asset_presets: Json | null;
  storage_asset_transform: string | null;
  storage_default_folder: string | DirectusFoldersEntity | null;
  theme_dark_overrides: Json | null;
  theme_light_overrides: Json | null;
  visual_editor_urls: Json | null;
}

export interface DirectusSharesEntity {
  collection: string | DirectusCollectionsEntity;
  date_created: string | null;
  date_end: string | null;
  date_start: string | null;
  id: string;
  item: string;
  max_uses: number | null;
  name: string | null;
  password: any | null;
  role: string | DirectusRolesEntity | null;
  times_used: number | null;
  user_created: string | DirectusUsersEntity | null;
}

export interface DirectusTranslationsEntity {
  id: string;
  key: string;
  language: string;
  value: string;
}

export interface DirectusUsersEntity {
  appearance: string | null;
  auth_data: Json | null;
  avatar: string | DirectusFilesEntity | null;
  description: string | null;
  email: string | null;
  email_notifications: boolean | null;
  external_identifier: string | null;
  first_name: string | null;
  id: string;
  language: string | null;
  last_access: string | null;
  last_name: string | null;
  last_page: string | null;
  location: string | null;
  password: any | null;
  policies: string[] | DirectusAccessEntity[];
  provider: string;
  role: string | DirectusRolesEntity | null;
  status: string;
  tags: Json | null;
  text_direction: string;
  tfa_secret: string | null;
  theme_dark: string | null;
  theme_dark_overrides: Json | null;
  theme_light: string | null;
  theme_light_overrides: Json | null;
  title: string | null;
  token: string | null;
}

export interface DirectusVersionsEntity {
  collection: string | DirectusCollectionsEntity;
  date_created: string | null;
  date_updated: string | null;
  delta: Json | null;
  hash: string | null;
  id: string;
  item: string;
  key: string;
  name: string | null;
  user_created: string | DirectusUsersEntity | null;
  user_updated: string | DirectusUsersEntity | null;
}

export interface DirectusWebhooksEntity {
  actions: any;
  collections: any;
  data: boolean;
  headers: Json | null;
  id: number;
  method: string;
  migrated_flow: string | DirectusFlowsEntity | null;
  name: string;
  status: string;
  url: string;
  was_active_before_deprecation: boolean;
}

export interface LabeledLinkEntity {
  id: number;
  label: string;
  link: number | AbstractLinkEntity | null;
}

export interface LanguagesEntity {
  code: string;
  direction: string | null;
  name: string | null;
}

export interface LinkWithIconEntity {
  icon_left: string | null;
  icon_right: string | null;
  id: number;
  label: string;
  link: number | AbstractLinkEntity | null;
}

export interface NavigationItemLevel1Entity {
  action_button: number | ButtonEntity | null;
  children: number[] | NavigationItemLevel2Entity[];
  id: number;
  label: string | null;
  settings_header_translations_id: number | SettingsHeaderTranslationsEntity | null;
  sort: number | null;
}

export interface NavigationItemLevel2Entity {
  children: number[] | NavigationItemLevel3Entity[];
  id: number;
  label: string;
  navigation_item_level1_id: number | NavigationItemLevel1Entity | null;
  sort: number | null;
}

export interface NavigationItemLevel3Entity {
  group_label: string | null;
  id: number;
  links: number[] | NavigationItemLevel3LabeledLinkEntity[];
  navigation_item_level2_id: number | NavigationItemLevel2Entity | null;
  sort: number | null;
}

export interface NavigationItemLevel3LabeledLinkEntity {
  id: number;
  labeled_link_id: number | LabeledLinkEntity | null;
  navigation_item_level3_id: number | NavigationItemLevel3Entity | null;
  sort: number | null;
}

export interface PageSearchEntity {
  body: string | null;
  description: string | null;
  id: number;
  language: string;
  page: number | PagesEntity;
  page_type: string | null;
  search_vector: any | null;
  title: string | null;
}

export interface PagesEntity {
  date_created: string | null;
  date_updated: string | null;
  env_cms_url: string | null;
  id: number;
  parent: number | PagesEntity | null;
  service_details: number | ServiceDetailsEntity | null;
  status: string;
  translations: number[] | PagesTranslationsEntity[];
  type: string;
  user_created: string | DirectusUsersEntity | null;
  user_updated: string | DirectusUsersEntity | null;
}

export interface PagesTranslationsEntity {
  blocks: number[] | PagesTranslationsBlocksEntity[];
  id: number;
  languages_code: string | LanguagesEntity | null;
  pages_id: number | PagesEntity | null;
  seo: Json | null;
  slug: string | null;
  title: string | null;
}

export interface PagesTranslationsBlocksEntity {
  collection: string | null;
  id: number;
  item: string | BlockHeroEntity | BlockHeroWithNumbersEntity | BlockHeroServiceEntity | BlockCardsGridEntity | BlockCardsGrid2Entity | BlockTextCardsEntity | BlockListImageEntity | BlockSplitBannerEntity | BlockSplitContentEntity | BlockContentEntity | BlockCtaEntity | BlockTabsEntity | BlockServicesCatalogEntity | BlockAttachmentsEntity | BlockContactFormEntity | null;
  pages_translations_id: number | PagesTranslationsEntity | null;
  sort: number | null;
}

export interface PopularSearchesEntity {
  id: number;
  language: string;
  query: string;
  sort: number | null;
}

export interface PreviewTokensEntity {
  expires: string;
  id: number;
  ip: string;
  session_token: string;
  token_hash: string;
  user: string;
  user_agent: string;
}

export interface RevalidationLogEntity {
  date_created: string | null;
  error: string | null;
  id: number;
  locale: string | null;
  path: string | null;
  response: string | null;
  source_collection: string | null;
  source_item: string | null;
  status_code: number | null;
}

export interface ServiceDetailsEntity {
  icon: string | null;
  id: number;
  service_type: string | null;
  status: string | null;
  target_group: string | null;
  translations: number[] | ServiceDetailsTranslationsEntity[];
}

export interface ServiceDetailsTranslationsEntity {
  id: number;
  key_info: string | null;
  languages_code: string | LanguagesEntity | null;
  service_details_id: number | ServiceDetailsEntity | null;
  short_description: string;
}

export interface SettingsEntity {
  date_updated: string | null;
  favicon: string | DirectusFilesEntity | null;
  footer_translations: number[] | SettingsFooterTranslationsEntity[];
  header_translations: number[] | SettingsHeaderTranslationsEntity[];
  id: number;
  llms_txt: string | null;
  logo: string | DirectusFilesEntity | null;
  logo_footer: string | DirectusFilesEntity | null;
  robots_txt: string | null;
  seo_translations: number[] | SettingsSeoTranslationsEntity[];
  social_links: number[] | SettingsSocialLinkEntity[];
  user_updated: string | DirectusUsersEntity | null;
}

export interface SettingsFooterTranslationsEntity {
  column1_content: string | null;
  column1_links: number[] | SettingsFooterTranslationsLinkWithIconEntity[];
  column1_title: string;
  column2_links: number[] | SettingsFooterTranslationsLinkWithIcon1Entity[];
  column2_title: string;
  column3_links: number[] | SettingsFooterTranslationsLinkWithIcon2Entity[];
  column3_title: string;
  copyright: string | null;
  id: number;
  languages_code: string | LanguagesEntity | null;
  policies_links: number[] | SettingsFooterTranslationsLinkWithIcon3Entity[];
  settings_id: number | SettingsEntity | null;
}

export interface SettingsFooterTranslationsLinkWithIconEntity {
  id: number;
  link_with_icon_id: number | LinkWithIconEntity | null;
  settings_footer_translations_id: number | SettingsFooterTranslationsEntity | null;
  sort: number | null;
}

export interface SettingsFooterTranslationsLinkWithIcon1Entity {
  id: number;
  link_with_icon_id: number | LinkWithIconEntity | null;
  settings_footer_translations_id: number | SettingsFooterTranslationsEntity | null;
  sort: number | null;
}

export interface SettingsFooterTranslationsLinkWithIcon2Entity {
  id: number;
  link_with_icon_id: number | LinkWithIconEntity | null;
  settings_footer_translations_id: number | SettingsFooterTranslationsEntity | null;
  sort: number | null;
}

export interface SettingsFooterTranslationsLinkWithIcon3Entity {
  id: number;
  link_with_icon_id: number | LinkWithIconEntity | null;
  settings_footer_translations_id: number | SettingsFooterTranslationsEntity | null;
  sort: number | null;
}

export interface SettingsHeaderTranslationsEntity {
  id: number;
  languages_code: string | LanguagesEntity | null;
  navigation: number[] | NavigationItemLevel1Entity[];
  right_side_links: number[] | SettingsHeaderTranslationsLinkWithIconEntity[];
  settings_id: number | SettingsEntity | null;
}

export interface SettingsHeaderTranslationsLinkWithIconEntity {
  id: number;
  link_with_icon_id: number | LinkWithIconEntity | null;
  settings_header_translations_id: number | SettingsHeaderTranslationsEntity | null;
  sort: number | null;
}

export interface SettingsSeoTranslationsEntity {
  id: number;
  languages_code: string | LanguagesEntity | null;
  seo: Json | null;
  settings_id: number | SettingsEntity | null;
  title_suffix: string | null;
}

export interface SettingsSocialLinkEntity {
  id: number;
  settings_id: number | SettingsEntity | null;
  social_link_id: number | SocialLinkEntity | null;
  sort: number | null;
}

export interface SocialLinkEntity {
  icon: string;
  id: number;
  label: string;
  link: number | AbstractLinkEntity | null;
}

export type Schema = {
  abstract_link: AbstractLinkEntity;
  ai_prompts: AiPromptsEntity;
  block_attachments: BlockAttachmentsEntity;
  block_attachments_files: BlockAttachmentsFilesEntity;
  block_attachments_labeled_link: BlockAttachmentsLabeledLinkEntity;
  block_cards_grid: BlockCardsGridEntity;
  block_cards_grid_item: BlockCardsGridItemEntity;
  block_cards_grid2: BlockCardsGrid2Entity;
  block_cards_grid2_item: BlockCardsGrid2ItemEntity;
  block_contact_form: BlockContactFormEntity;
  block_contact_form_item: BlockContactFormItemEntity;
  block_contact_form_item_link_with_icon: BlockContactFormItemLinkWithIconEntity;
  block_content: BlockContentEntity;
  block_content_item_alert: BlockContentItemAlertEntity;
  block_content_item_rich: BlockContentItemRichEntity;
  block_content_item_rich_collapsible: BlockContentItemRichCollapsibleEntity;
  block_content_items: BlockContentItemsEntity;
  block_content_sidebar_item_btn: BlockContentSidebarItemBtnEntity;
  block_content_sidebar_item_kv: BlockContentSidebarItemKvEntity;
  block_content_sidebar_items: BlockContentSidebarItemsEntity;
  block_cta: BlockCtaEntity;
  block_cta_button: BlockCtaButtonEntity;
  block_hero: BlockHeroEntity;
  block_hero_button: BlockHeroButtonEntity;
  block_hero_service: BlockHeroServiceEntity;
  block_hero_service_button: BlockHeroServiceButtonEntity;
  block_hero_with_numbers: BlockHeroWithNumbersEntity;
  block_hero_with_numbers_button: BlockHeroWithNumbersButtonEntity;
  block_hero_with_numbers_item: BlockHeroWithNumbersItemEntity;
  block_list_image: BlockListImageEntity;
  block_list_image_item: BlockListImageItemEntity;
  block_services_catalog: BlockServicesCatalogEntity;
  block_split_banner: BlockSplitBannerEntity;
  block_split_banner_button: BlockSplitBannerButtonEntity;
  block_split_content: BlockSplitContentEntity;
  block_tabs: BlockTabsEntity;
  block_tabs_card: BlockTabsCardEntity;
  block_tabs_files: BlockTabsFilesEntity;
  block_tabs_files_files: BlockTabsFilesFilesEntity;
  block_tabs_group: BlockTabsGroupEntity;
  block_tabs_group_blocks: BlockTabsGroupBlocksEntity;
  block_tabs_links: BlockTabsLinksEntity;
  block_tabs_links_labeled_link: BlockTabsLinksLabeledLinkEntity;
  block_tabs_text: BlockTabsTextEntity;
  block_text_cards: BlockTextCardsEntity;
  block_text_cards_button: BlockTextCardsButtonEntity;
  block_text_cards_item: BlockTextCardsItemEntity;
  button: ButtonEntity;
  contact_requests: ContactRequestsEntity;
  directus_access: DirectusAccessEntity;
  directus_activity: DirectusActivityEntity;
  directus_collections: DirectusCollectionsEntity;
  directus_comments: DirectusCommentsEntity;
  directus_dashboards: DirectusDashboardsEntity;
  directus_extensions: DirectusExtensionsEntity;
  directus_fields: DirectusFieldsEntity;
  directus_files: DirectusFilesEntity;
  directus_flows: DirectusFlowsEntity;
  directus_folders: DirectusFoldersEntity;
  directus_migrations: DirectusMigrationsEntity;
  directus_notifications: DirectusNotificationsEntity;
  directus_operations: DirectusOperationsEntity;
  directus_panels: DirectusPanelsEntity;
  directus_permissions: DirectusPermissionsEntity;
  directus_policies: DirectusPoliciesEntity;
  directus_presets: DirectusPresetsEntity;
  directus_relations: DirectusRelationsEntity;
  directus_revisions: DirectusRevisionsEntity;
  directus_roles: DirectusRolesEntity;
  directus_sessions: DirectusSessionsEntity;
  directus_settings: DirectusSettingsEntity;
  directus_shares: DirectusSharesEntity;
  directus_translations: DirectusTranslationsEntity;
  directus_users: DirectusUsersEntity;
  directus_versions: DirectusVersionsEntity;
  directus_webhooks: DirectusWebhooksEntity;
  labeled_link: LabeledLinkEntity;
  languages: LanguagesEntity;
  link_with_icon: LinkWithIconEntity;
  navigation_item_level1: NavigationItemLevel1Entity;
  navigation_item_level2: NavigationItemLevel2Entity;
  navigation_item_level3: NavigationItemLevel3Entity;
  navigation_item_level3_labeled_link: NavigationItemLevel3LabeledLinkEntity;
  page_search: PageSearchEntity;
  pages: PagesEntity;
  pages_translations: PagesTranslationsEntity;
  pages_translations_blocks: PagesTranslationsBlocksEntity;
  popular_searches: PopularSearchesEntity;
  preview_tokens: PreviewTokensEntity;
  revalidation_log: RevalidationLogEntity;
  service_details: ServiceDetailsEntity;
  service_details_translations: ServiceDetailsTranslationsEntity;
  settings: SettingsEntity;
  settings_footer_translations: SettingsFooterTranslationsEntity;
  settings_footer_translations_link_with_icon: SettingsFooterTranslationsLinkWithIconEntity;
  settings_footer_translations_link_with_icon_1: SettingsFooterTranslationsLinkWithIcon1Entity;
  settings_footer_translations_link_with_icon_2: SettingsFooterTranslationsLinkWithIcon2Entity;
  settings_footer_translations_link_with_icon_3: SettingsFooterTranslationsLinkWithIcon3Entity;
  settings_header_translations: SettingsHeaderTranslationsEntity;
  settings_header_translations_link_with_icon: SettingsHeaderTranslationsLinkWithIconEntity;
  settings_seo_translations: SettingsSeoTranslationsEntity;
  settings_social_link: SettingsSocialLinkEntity;
  social_link: SocialLinkEntity;
};
