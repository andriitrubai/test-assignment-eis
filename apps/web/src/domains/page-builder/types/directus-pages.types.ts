import type { PageNodeFragment, PagePreviewQuery, PagesTreeQuery } from "@/infra/directus/generated/graphql";

export type DirectusPagesResponse = PagesTreeQuery;

export type DirectusPagePreviewResponse = PagePreviewQuery;

export type DirectusPage = PageNodeFragment;
