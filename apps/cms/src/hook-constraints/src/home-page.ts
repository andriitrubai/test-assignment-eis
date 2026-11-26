import { InvalidPayloadError } from "@directus/errors";
import type { ApiExtensionContext, RegisterFunctions } from "@directus/extensions";
import type { PrimaryKey } from "@directus/types";
import type { Knex } from "knex";

import { itemsServiceFactory, type PagesEntity, type PlainFields } from "@eis/cms-common";

export const registerHomePageGuard = ({ filter }: RegisterFunctions, context: ApiExtensionContext) => {
  filter<PlainFields<PagesEntity>>("pages.items.create", async (payload, _meta, { database }) => {
    await rejectSecondHome(context, database, payload);
    return payload;
  });

  filter<Partial<PlainFields<PagesEntity>>>("pages.items.update", async (payload, meta, { database }) => {
    await rejectSecondHome(context, database, payload, meta.keys);
    return payload;
  });
};

const rejectSecondHome = async (
  context: ApiExtensionContext,
  database: Knex,
  payload: Partial<PlainFields<PagesEntity>>,
  keys?: PrimaryKey[],
) => {
  if (payload.type !== "home") return;
  if (keys && keys.length > 1) throw new InvalidPayloadError({ reason: "Only one page can be the home page" });

  const [pages] = await itemsServiceFactory(["pages"], context, database);
  const existing = await pages.readByQuery({
    filter: {
      _and: [{ type: { _eq: "home" } }, ...(keys?.length ? [{ id: { _nin: keys } }] : [])],
    },
    fields: ["id"],
    limit: 1,
  });

  if (existing.length > 0) throw new InvalidPayloadError({ reason: "Only one page can be the home page" });
};
