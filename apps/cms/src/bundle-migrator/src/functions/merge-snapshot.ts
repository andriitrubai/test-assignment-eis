/* eslint-disable @typescript-eslint/no-explicit-any */

import path from "node:path";

import fs from "fs-extra";
import yaml from "js-yaml";

import { FullSnapshot } from "../types";

const mergeSnapshot = async (schemaDir: string): Promise<FullSnapshot> => {
  const rootFile = path.join(schemaDir, "root.yml");
  const root = yaml.load(await fs.readFile(rootFile, "utf8")) as {
    version?: number;
    directus?: any;
    vendor?: any;
    systemFields?: FullSnapshot["systemFields"];
  };

  const dirs = (await fs.readdir(schemaDir)).filter((d) => fs.statSync(path.join(schemaDir, d)).isDirectory());

  const snapshot: FullSnapshot = {
    version: root?.version || 0,
    directus: root?.directus || {},
    vendor: root?.vendor || {},
    collections: [],
    fields: [],
    relations: [],
    systemFields: root?.systemFields ?? [],
    data: {},
  };

  for (const dirName of dirs.sort()) {
    const dirPath = path.join(schemaDir, dirName);
    const files = (await fs.readdir(dirPath)).sort();

    for (const file of files) {
      const content = yaml.load(await fs.readFile(path.join(dirPath, file), "utf8")) as {
        collection?: FullSnapshot["collections"][0];
        fields?: FullSnapshot["fields"];
        relations?: FullSnapshot["relations"];
        data?: any[];
      };
      if (content.collection) snapshot.collections.push(content.collection);
      if (content.fields) snapshot.fields.push(...content.fields);
      if (content.relations) snapshot.relations.push(...content.relations);
      if (content.data) snapshot.data[dirName] = content.data;
    }
  }

  return snapshot;
};

export default mergeSnapshot;
