import { toDirectusLocale } from "@/infra/directus";
import { ScaffoldDocument } from "@/infra/directus/generated/graphql";

import { toScaffoldData } from "../mappers/directus-scaffold.mapper";

import type { ScaffoldRepository } from "./scaffold.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusScaffoldRepository = (query: DirectusServer["query"]): ScaffoldRepository => {
  return {
    findScaffold: async (locale, resolvePagePath) => {
      const response = await query(ScaffoldDocument, { language: toDirectusLocale(locale) });

      return toScaffoldData(response, { locale, resolvePagePath });
    },
  };
};
