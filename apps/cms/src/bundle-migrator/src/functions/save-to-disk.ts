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
  const ignoreDataFor = snapshotConfig?.[phase]?.ignore_collections || [];

  if (ignoreDataFor.length > 0) {
    snapshot.data = Object.fromEntries(
      Object.entries(snapshot.data).filter(([collection]) => {
        return !ignoreDataFor.includes(collection);
      }),
    );
  }

  await clearFolder(snapshotFolder);
  await splitSnapshot(snapshot, snapshotFolder);

  return snapshot;
};

export default saveToDisk;
