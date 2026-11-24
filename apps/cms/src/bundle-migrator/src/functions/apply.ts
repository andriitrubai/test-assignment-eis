/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-non-null-assertion */

// TODO: typing improvement's needed

import { EndpointExtensionContext } from "@directus/extensions";

import { intersection, isEqual, uniq } from "lodash-es";

import { adminAccountability } from "../constants";
import diff from "./diff";

const apply = async (
  payload: Awaited<ReturnType<typeof diff>>,
  includeCollections: string[] | null,
  context: EndpointExtensionContext,
) => {
  const { services, getSchema, database } = context;
  const { SchemaService, RelationsService, FieldsService, ItemsService } = services;

  const schema = await getSchema();
  const schemaService = new SchemaService({
    accountability: adminAccountability,
    schema,
  });

  const filteredDiff = {
    ...payload,
    diff: { ...payload.diff, data: undefined },
  };
  delete filteredDiff.diff.data;

  const currentSnapshot = await schemaService.snapshot();
  const { hash } = schemaService.getHashedSnapshot(currentSnapshot);
  filteredDiff.hash = hash;

  await schemaService.apply(filteredDiff);

  const newSchema = await getSchema();
  const relationsService = new RelationsService({
    schema: newSchema,
    accountability: adminAccountability,
  });
  const fieldsService = new FieldsService({
    schema: newSchema,
    accountability: adminAccountability,
  });
  const relations = await relationsService.readAll();
  const fields = await fieldsService.readAll();

  let allowedCollections = Object.keys(payload.diff.data);

  if (Array.isArray(includeCollections)) {
    allowedCollections = intersection(allowedCollections, includeCollections);
  }

  const foreignCollectionsFor: Record<
    string,
    {
      foreignFields: {
        field: string;
        related_collection: string;
        isNullable: boolean;
      }[];
      strictlyRelatedCollections: string[];
      lenientlyRelatedCollections: string[];
    }
  > = {};

  for (const collection of allowedCollections) {
    const foreignRelations = relations.filter((rel) => rel.collection === collection);

    const foreignFields = foreignRelations.map((rel) => {
      const fieldSchema = fields.find((f) => f.collection === rel.collection && f.field === rel.field)?.schema;

      return {
        field: rel.field,
        related_collection: rel.related_collection!,
        isNullable: fieldSchema?.is_nullable || false,
      };
    });

    foreignCollectionsFor[collection] = {
      foreignFields,
      strictlyRelatedCollections: foreignFields.filter((f) => !f.isNullable).map((f) => f.related_collection),
      lenientlyRelatedCollections: foreignFields.filter((f) => f.isNullable).map((f) => f.related_collection),
    };
  }

  const collectionsWithoutRelations = allowedCollections.filter(
    (collection) => !foreignCollectionsFor[collection]?.foreignFields.length,
  );

  // Put collections without relations first, to minimize the amount
  // of loops we need to process
  allowedCollections = [
    ...collectionsWithoutRelations,
    ...allowedCollections.filter((c) => !collectionsWithoutRelations.includes(c)),
  ];

  const dataToRestore: {
    collection: string;
    primaryKey: string;
    itemKey: string | number;
    data: any;
  }[] = [];

  const addSingleItem = async (collection: string, data: any) => {
    const service = new ItemsService(collection, { schema: newSchema });
    const primaryKey = newSchema.collections[collection]?.primary;

    // -- //

    const lenientlyRelatedFields =
      foreignCollectionsFor[collection]?.foreignFields.filter((f) => f.isNullable).map((f) => f.field) || [];

    // Remove leniently related fields, as they might cause
    // issues with loops,but we will restore them later
    const filteredData = {
      ...data,
    };
    const deletedData: any = {};
    for (const field of lenientlyRelatedFields) {
      deletedData[field] = filteredData[field];
      delete filteredData[field];
    }

    if (lenientlyRelatedFields.length) {
      dataToRestore.push({
        collection,
        primaryKey: primaryKey!,
        itemKey: filteredData[primaryKey!],
        data: deletedData,
      });
    }

    // -- //

    console.log("addSingleItem", collection, filteredData[primaryKey!]);

    const stillNeedToAdd = payload.diff.data[collection]!.find(
      (el) => el.kind === "D" && el.path![0].toString() === filteredData[primaryKey!].toString(),
    );

    if (!stillNeedToAdd) {
      console.log("No more need to add");
      return;
    }

    const loops = relations.filter((el) => el.collection === collection && el.related_collection === collection);

    if (loops.length) {
      for (let j = 0; j < loops.length; j += 1) {
        const { field } = loops[j]!;

        if (filteredData[field] === null) {
          continue;
        }

        const foreignField = loops[j]!.schema!.foreign_key_column;
        const foreignItem = await service.readByQuery({
          filter: {
            [foreignField]: {
              _eq: filteredData[field],
            },
          },
        });

        if (
          !foreignItem.length &&
          loops[j]!.schema!.foreign_key_table !== collection // In some cases, the item might be related to itself, so we need to check that as well
        ) {
          console.log("Found not existing dependency", collection, foreignField, "=", filteredData[field]);

          const foreignItemX = payload.diff.data[collection]!.find(
            (el) => el.kind === "D" && el.lhs[foreignField] === filteredData[field],
          );

          if (!foreignItemX) {
            throw new Error("Can't find foreign item...");
          }

          await addSingleItem(collection, (foreignItemX as { lhs: any }).lhs);
        }
      }
    }

    await database(collection).insert(filteredData);

    payload.diff.data[collection] = payload.diff.data[collection]!.filter(
      (el) => el.kind !== "D" || (el.kind === "D" && el.path?.[0].toString() !== filteredData[primaryKey!].toString()),
    );
  };

  // Add deleted items
  const addData = async (collections: string[], stack: string[][] = []) => {
    if (stack.find((el) => isEqual(el, collections))) {
      console.log("[addData] Loop detected");
      return;
    }

    for (const collection of collections) {
      console.log("[addData] processing collection: ", collection);
      const foreignStrictlyRelatedCollections = foreignCollectionsFor[collection]?.strictlyRelatedCollections || [];

      if (foreignStrictlyRelatedCollections.length) {
        console.log("foreignCollections", collection, foreignStrictlyRelatedCollections);

        await addData(foreignStrictlyRelatedCollections, [...stack, collections]);
      }

      const collectionDiff = payload.diff.data[collection];

      if (!collectionDiff) {
        continue;
      }

      const itemsToAdd = collectionDiff.filter((el) => el.kind === "D");

      if (!allowedCollections.includes(collection)) {
        console.log("[addData] Ignoring collection", collection);
        return;
      }

      for (let j = 0; j < itemsToAdd.length; j += 1) {
        await addSingleItem(collection, itemsToAdd[j]!.lhs);
      }
    }
  };

  // Update items
  const updateData = async (collections: string[]) => {
    for (const collection of collections) {
      const collectionDiff = payload.diff.data[collection];

      if (!collectionDiff) {
        continue;
      }

      const itemsToUpdate = collectionDiff.filter((el) => el.kind === "E");

      if (!itemsToUpdate.length) {
        continue;
      }

      if (!allowedCollections.includes(collection)) {
        console.log("[updateData] Ignoring collection", collection);
        return;
      }

      const primaryKey = newSchema.collections[collection]!.primary;

      for (let k = 0; k < itemsToUpdate.length; k += 1) {
        const field = itemsToUpdate[k]!.path![1];

        await database(collection)
          .where(primaryKey, itemsToUpdate[k]!.path![0])
          .update({ [field]: itemsToUpdate[k]!.lhs });
      }

      payload.diff.data[collection] = payload.diff.data[collection]!.filter((el) => el.kind !== "E");
    }
  };

  // Delete added items
  const deleteData = async (collections: string[], stack: string[][] = []) => {
    if (stack.find((el) => isEqual(el, collections))) {
      console.log("[deleteData] Loop detected");
      return;
    }

    for (const collection of collections) {
      const collectionDiff = payload.diff.data[collection];

      if (!collectionDiff) {
        continue;
      }

      const itemsToDelete = collectionDiff.filter((el) => el.kind === "N");

      if (!itemsToDelete.length) {
        continue;
      }

      const foreignCollections = relations
        .filter((el) => el.related_collection === collection && el.collection !== collection)
        .map((el) => el.collection);

      if (foreignCollections.length) {
        await deleteData(uniq(foreignCollections), [...stack, collections]);
        // await updateData(uniq(foreignCollections));
      }

      const service = new ItemsService(collection, {
        schema: newSchema,
        accountability: adminAccountability,
      });

      if (!allowedCollections.includes(collection)) {
        console.log("[deleteData] Ignoring collection", collection);
        return;
      }

      const filtered = [];

      for (let j = 0; j < itemsToDelete.length; j += 1) {
        if (itemsToDelete[j]!.path!.length !== 1) {
          console.log("[deleteData] ignoring deep change");
          continue;
        }

        filtered.push(itemsToDelete[j]);
      }

      await service.deleteMany(
        filtered.map((el) => el!.path![0]),
        {
          emitEvents: false,
        },
      );

      payload.diff.data[collection] = payload.diff.data[collection]!.filter((el) => el.kind !== "N");
    }
  };

  const restoreRelationalData = async () => {
    for (const { collection, itemKey, data, primaryKey } of dataToRestore) {
      console.log("restoreRelationalData", collection, itemKey);
      await database(collection).where(primaryKey, itemKey).update(data);
    }
  };

  console.log(`Applying data for collections:`);
  for (const collection of allowedCollections) {
    const hasLoops = (foreignCollectionsFor[collection]?.foreignFields.length || 0) > 0;
    const loopsText = hasLoops
      ? `(loops: ${foreignCollectionsFor[collection]?.foreignFields.length || 0}, strict: ${foreignCollectionsFor[collection]?.strictlyRelatedCollections.length || 0}, lenient: ${foreignCollectionsFor[collection]?.lenientlyRelatedCollections.length || 0})`
      : "";

    console.log(`- ${collection}: ${loopsText}`);
  }

  await deleteData(allowedCollections);
  await addData(allowedCollections);
  await updateData(allowedCollections);
  await restoreRelationalData();

  // Update autoincrement values for tables with autoincrement enabled
  // It's PostgreSQL-related issue

  const schemaKeys = Object.keys(newSchema.collections);
  for (const key of schemaKeys) {
    const collection = newSchema.collections[key]!;

    if (collection.fields[collection.primary]?.defaultValue === "AUTO_INCREMENT") {
      await database.raw(
        `select setval('"${collection.collection}_${collection.primary}_seq"', max(${collection.primary})) from "${collection.collection}"`,
      );
    }
  }
};

export default apply;
