import type { PagesTreeQuery } from "@/infra/directus/generated/graphql";

export type DirectusPagesResponse = PagesTreeQuery;

export type DirectusPage = PagesTreeQuery["pages"][number];
