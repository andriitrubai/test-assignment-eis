/* eslint-disable @typescript-eslint/no-non-null-assertion */
import path from "node:path";

import fs from "fs-extra";
import yaml from "js-yaml";

import { FullSnapshot } from "../types";

const dump = (value: unknown) => yaml.dump(value, { quotingType: '"' });

const splitSnapshot = async (snapshot: FullSnapshot, outputDir: string) => {
  const { version, directus, vendor, collections, fields, relations, systemFields, data } = snapshot;

  await fs.ensureDir(outputDir);
  await fs.writeFile(
    path.join(outputDir, "root.yml"),
    dump({ version, directus, vendor, systemFields: systemFields ?? [] }),
  );

  const fieldsByCollection: Record<string, FullSnapshot["fields"]> = {};
  const relationsByCollection: Record<string, FullSnapshot["relations"]> = {};

  (fields || ([] as FullSnapshot["fields"])).forEach((f) => {
    if (!fieldsByCollection[f.collection]) fieldsByCollection[f.collection] = [];
    fieldsByCollection[f.collection]!.push(f);
  });

  (relations || ([] as FullSnapshot["relations"])).forEach((r) => {
    if (!relationsByCollection[r.collection]) relationsByCollection[r.collection] = [];
    relationsByCollection[r.collection]!.push(r);
  });

  // schema/collection-name/collection-name.yml
  for (const collection of collections) {
    const name = collection.collection;
    const dir = path.join(outputDir, name);
    await fs.ensureDir(dir);

    await fs.writeFile(path.join(dir, `${name.toLowerCase()}.yml`), dump({ collection }));
  }

  // schema/collection-name/collection-name-fields.yml
  for (const collection in fieldsByCollection) {
    const dir = path.join(outputDir, collection);
    await fs.ensureDir(dir);

    if (fieldsByCollection[collection]?.length) {
      await fs.writeFile(
        path.join(dir, `${collection.toLowerCase()}.fields.yml`),
        dump({ fields: fieldsByCollection[collection] }),
      );
    }
  }

  // schema/collection-name/collection-name-relations.yml
  for (const collection in relationsByCollection) {
    const dir = path.join(outputDir, collection);
    await fs.ensureDir(dir);

    if (relationsByCollection[collection]?.length) {
      await fs.writeFile(
        path.join(dir, `${collection.toLowerCase()}.relations.yml`),
        dump({ relations: relationsByCollection[collection] }),
      );
    }
  }

  // schema/collection-name/collection-name-data.yml
  for (const collection in data) {
    const dir = path.join(outputDir, collection);
    await fs.ensureDir(dir);

    if (data?.[collection]) {
      await fs.writeFile(path.join(dir, `${collection.toLowerCase()}.data.yml`), dump({ data: data[collection] }));
    }
  }
};

export default splitSnapshot;
