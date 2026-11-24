/* eslint-disable @typescript-eslint/no-explicit-any */

import { EndpointExtensionContext } from "@directus/extensions";
import { Snapshot } from "@directus/types";

import deepDiff from "deep-diff";
import hash from "object-hash";

import { adminAccountability } from "../constants";
import { FullSnapshot } from "../types";
import createDataSnapshot from "./create-data-snapshot";

const getVersionedHash = (item: Snapshot) => {
  const version = "12.1.2";
  return hash({ item, version });
};

const diff = async (
  {
    snapshot,
    includeCollections,
    force = false,
  }: {
    snapshot: FullSnapshot;
    includeCollections: string[] | null;
    force?: boolean;
  },
  context: EndpointExtensionContext,
) => {
  const { services, getSchema } = context;
  const { SchemaService } = services;
  const schema = await getSchema();
  const service = new SchemaService({
    accountability: adminAccountability,
    schema,
  });
  const currentSnapshot = await service.snapshot();
  const currentDataSnapshot = await createDataSnapshot(includeCollections, context);

  const filteredSnapshot: Snapshot = {
    version: snapshot.version,
    directus: snapshot.directus,
    vendor: snapshot.vendor,
    collections: snapshot.collections,
    fields: snapshot.fields,
    relations: snapshot.relations,
    systemFields: snapshot.systemFields,
  };

  const snapshotDiff = await service.diff(filteredSnapshot, {
    currentSnapshot,
    force: force || false,
  });

  const dataDiff: Record<string, deepDiff.Diff<any, any>[]> = {};

  const snapshotDataKeys = Object.keys(snapshot.data);
  for (const collection of snapshotDataKeys) {
    const diffs = deepDiff.diff(snapshot.data[collection], currentDataSnapshot[collection] || {});

    if (diffs) {
      dataDiff[collection] = diffs;
    }
  }

  return {
    diff: {
      collections: snapshotDiff?.collections || [],
      relations: snapshotDiff?.relations || [],
      fields: snapshotDiff?.fields || [],
      systemFields: snapshotDiff?.systemFields || [],
      data: dataDiff,
    },
    hash: getVersionedHash(currentSnapshot),
  };
};

export default diff;
