import { EndpointExtensionContext } from "@directus/extensions";

import { FullSnapshot } from "../types";

// Directus creates its own rows in system tables before this hook runs.
const isProjectCollection = (collection: string) => !collection.startsWith("directus_");

const projectCollections = (snapshot: FullSnapshot) =>
  Object.keys(snapshot.data).filter((collection) => {
    if (!isProjectCollection(collection)) return false;

    const rows = snapshot.data[collection];
    return rows !== undefined && Object.keys(rows).length > 0;
  });

const isCleanDatabase = async (database: EndpointExtensionContext["database"], snapshot: FullSnapshot) => {
  const collections = projectCollections(snapshot);

  if (collections.length === 0) return false;

  for (const collection of collections) {
    if (!(await database.schema.hasTable(collection))) continue;

    const row = await database(collection).first();
    if (row) return false;
  }

  return true;
};

export default isCleanDatabase;
