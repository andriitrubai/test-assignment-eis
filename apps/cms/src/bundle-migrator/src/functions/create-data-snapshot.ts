/* eslint-disable @typescript-eslint/no-explicit-any */

import { EndpointExtensionContext } from "@directus/extensions";

import { DataSnapshot } from "../types";

const collectionsToExclude = [
  "directus_collections",
  "directus_relations",
  "directus_fields",
  "directus_activity",
  "directus_revisions",
  "directus_sessions",
];

const createDataSnapshot = async (includeCollections: string[] | null, context: EndpointExtensionContext) => {
  const { getSchema, database, services } = context;
  const { CollectionsService } = services;

  const schema = await getSchema();
  const collectionsService = new CollectionsService({ schema });
  const collections = await collectionsService.readByQuery();

  const result: DataSnapshot = {};

  for (const collection of collections) {
    const primaryKey = schema.collections[collection.collection]?.primary;

    if (collectionsToExclude.includes(collection.collection) || !collection.meta || !primaryKey) {
      continue;
    }

    if (Array.isArray(includeCollections) && !includeCollections.includes(collection.collection)) {
      continue;
    }

    let offset = 0;
    const data: Record<string, any> = {};
    const limit = 10000;

    while (true) {
      const rows = await database(collection.collection)
        .select()
        .offset(offset)
        .limit(limit)
        .orderBy(primaryKey, "asc");

      offset += limit;

      for (let k = 0; k < rows.length; k++) {
        const item = rows[k];

        data[item[primaryKey]] = JSON.parse(JSON.stringify(item));
      }

      if (rows.length < limit) {
        break;
      }
    }

    result[collection.collection] = data;
  }

  return result;
};

export default createDataSnapshot;
