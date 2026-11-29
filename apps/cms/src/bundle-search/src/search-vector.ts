import type { Knex } from "knex";

import type { SiteLanguage } from "./languages";

export const searchConfig = (language: SiteLanguage): "english" | "estonian" => {
  return language === "en" ? "english" : "estonian";
};

// Directus cannot create a tsvector column, so the hook adds one the snapshot does not track.
const searchVector = `
  setweight(to_tsvector(case language when 'en' then 'english'::regconfig else 'estonian'::regconfig end, coalesce(title, '')), 'A') ||
  setweight(to_tsvector(case language when 'en' then 'english'::regconfig else 'estonian'::regconfig end, coalesce(description, '')), 'B') ||
  setweight(to_tsvector(case language when 'en' then 'english'::regconfig else 'estonian'::regconfig end, coalesce(body, '')), 'C')
`;

export const ensureSearchVector = async (database: Knex): Promise<void> => {
  await database.raw(`
    alter table page_search
    add column if not exists search_vector tsvector
    generated always as (${searchVector}) stored
  `);
  await database.raw(`
    create index if not exists page_search_search_vector_idx
    on page_search using gin (search_vector)
  `);
};
