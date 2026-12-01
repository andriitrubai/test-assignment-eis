import { EndpointExtensionContext } from "@directus/extensions";

import { snapshotFolder } from "../constants";
import { ConfigSchema } from "../schemas/config-schema";
import clearFolder from "./clear-folder";
import createSnapshot from "./create-snapshot";
import getPhase from "./get-phase";
import splitSnapshot from "./split-snapshot";

const saveToDisk = async (snapshotConfig: ConfigSchema, context: EndpointExtensionContext) => {
  const snapshot = await createSnapshot(context);

  const phase = getPhase();
  const phaseConfig = snapshotConfig?.[phase];
  const ignoreDataFor = phaseConfig?.ignore_collections || [];
  const ignoreFields = phaseConfig?.ignore_fields || {};

  if (ignoreDataFor.length > 0) {
    snapshot.data = Object.fromEntries(
      Object.entries(snapshot.data).filter(([collection]) => {
        return !ignoreDataFor.includes(collection);
      }),
    );
  }

  for (const [collection, fields] of Object.entries(ignoreFields)) {
    const rows = snapshot.data[collection];

    if (!rows || fields.length === 0) continue;

    for (const item of Object.values(rows)) {
      for (const field of fields) {
        delete item[field];
      }
    }
  }

  await clearFolder(snapshotFolder);
  await splitSnapshot(snapshot, snapshotFolder);

  return snapshot;
};

export default saveToDisk;
