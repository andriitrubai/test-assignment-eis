/* eslint-disable @typescript-eslint/no-non-null-assertion */
import fs from "node:fs";

import { defineHook } from "@directus/extensions";

import { defaultSnapshotConfig, includeCollectionsDataOnProd, snapshotConfigPath, snapshotFolder } from "../constants";
import apply from "../functions/apply";
import diff from "../functions/diff";
import getPhase from "../functions/get-phase";
import isCleanDatabase from "../functions/is-clean-database";
import loadFromDisk from "../functions/load-from-disk";
import saveToDisk from "../functions/save-to-disk";
import syncDemoCredentials from "../functions/sync-demo-credentials";
import { configSchema } from "../schemas/config-schema";
import { FullSnapshot } from "../types";
import { addNonProdUI } from "./add-non-prod-ui";

export default defineHook((registerFunctions, context) => {
  const { init } = registerFunctions;
  const phase = getPhase();

  addNonProdUI(registerFunctions, context);

  init("app.before", async ({ app }) => {
    try {
      const snapshotConfig = { ...defaultSnapshotConfig };

      if (fs.existsSync(snapshotConfigPath)) {
        try {
          const snapshotConfigData = fs.readFileSync(snapshotConfigPath, {
            encoding: "utf-8",
          });
          const parsedData = JSON.parse(snapshotConfigData);
          const parsedValidation = configSchema.parse(parsedData);

          Object.assign(snapshotConfig, parsedValidation);
        } catch {
          console.error("Snapshot file is present but cannot be read");
        }
      }

      app.locals.snapshotConfig = snapshotConfig;

      if (!fs.existsSync(`${snapshotFolder}/root.yml`)) {
        console.log("Snapshot file not found. Creating a new one...");
        await saveToDisk(app.locals.snapshotConfig, context);
      } else {
        let snapshot: FullSnapshot | null = null;
        let time;

        // try
        // {
        time = new Date().getTime();
        snapshot = await loadFromDisk();
        console.log("Snapshot file read: ", `${new Date().getTime() - time}ms`);

        const snapshotDataKeys = Object.keys(snapshot.data);

        for (const collection of snapshotDataKeys) {
          const snapshotCollectionKeys = Object.keys(snapshot.data[collection]!);

          for (const itemId of snapshotCollectionKeys) {
            const propertyKeys = Object.keys(snapshot.data[collection]![itemId]);

            for (const property of propertyKeys) {
              if (
                typeof snapshot.data[collection]![itemId][property] === "object" &&
                snapshot.data[collection]![itemId][property] !== null
              ) {
                snapshot.data[collection]![itemId][property] = JSON.stringify(
                  snapshot.data[collection]![itemId][property],
                );
              }
            }
          }
        }
        // }
        // catch (e)
        // {
        //   throw e;
        // }

        let includeCollections: string[] | null = null;

        if (phase === "production") {
          const cleanDatabase = await isCleanDatabase(context.database, snapshot);

          if (cleanDatabase) {
            console.log("Clean production database. Applying snapshot data once.");
          } else {
            includeCollections = [
              ...includeCollectionsDataOnProd,
              ...(app.locals.snapshotConfig[phase]?.apply_data_for || []),
            ];
          }
        }

        time = new Date().getTime();
        const diffResult = await diff(
          {
            snapshot,
            includeCollections,
          },
          context,
        );
        console.log("Snapshot diff calculation: ", `${new Date().getTime() - time}ms`);

        time = new Date().getTime();
        await apply(diffResult, includeCollections, context);

        console.log("Snapshot applying: ", `${new Date().getTime() - time}ms`);
        console.log("Snapshot applied");
      }

      await syncDemoCredentials(context);
    } catch (e) {
      console.log("Snapshot applying error:");
      console.log(e);

      process.exit(1);
    }
  });
});
