import { InvalidPayloadError } from "@directus/errors";
import { defineEndpoint } from "@directus/extensions-sdk";

import { validate } from "uuid";

import { typesOutputPath } from "../constants";
import apply from "../functions/apply";
import diff from "../functions/diff";
import { generateTypes, generateTypesFile } from "../functions/generate-types/generate-types";
import { getSchemaOverviewByRole } from "../functions/generate-types/get-schema-overview-by-role";
import getPhase from "../functions/get-phase";
import loadFromDisk from "../functions/load-from-disk";
import saveToDisk from "../functions/save-to-disk";
import { assertAccess } from "../middlewares/assert-access";
import { FullSnapshot } from "../types";

export default defineEndpoint((router, context) => {
  router.get("/diff", assertAccess, async (req, res, next) => {
    let snapshot: FullSnapshot;

    try {
      snapshot = await loadFromDisk();
    } catch (e) {
      return next(e);
    }

    const snapshotDiff = await diff(
      {
        snapshot,
        includeCollections: [],
        force: "force" in req.query,
      },
      context,
    );

    res.send(snapshotDiff);
  });

  router.get("/generate", assertAccess, async (req, res, next) => {
    try {
      const snapshot = await saveToDisk(req.app.locals.snapshotConfig, context);
      const phase = getPhase();
      const schema = await context.getSchema({
        bypassCache: true,
      });

      if (phase !== "production") {
        await generateTypesFile(schema, typesOutputPath);
      }

      res.send(snapshot);
    } catch (e) {
      next(e);
    }
  });

  router.get("/apply", assertAccess, async (req, res, next) => {
    let snapshot: FullSnapshot;

    try {
      snapshot = await loadFromDisk();
    } catch (e) {
      return next(e);
    }

    const snapshotDiff = await diff(
      {
        snapshot,
        includeCollections: [],
        force: "force" in req.query,
      },
      context,
    );

    await apply(snapshotDiff, [], context);

    res.send("OK");
  });

  router.get("/types/:roleId?", assertAccess, async (req, res, next) => {
    try {
      const schemaTypeNameParam = req.query.schemaTypeName as string | undefined;
      const roleIdParam = req.params.roleId;
      const schema = await context.getSchema({
        bypassCache: true,
      });

      if (roleIdParam && roleIdParam !== "public") {
        const { RolesService } = context.services;
        const rolesService = new RolesService({
          schema,
        });

        if (validate(roleIdParam) === false) {
          return next(
            new InvalidPayloadError({
              reason: "Invalid role ID",
            }),
          );
        }

        const [role] = await rolesService.readByQuery({
          filter: {
            id: {
              _eq: roleIdParam,
            },
          },
          limit: 1,
        });

        if (!role) {
          return next(
            new InvalidPayloadError({
              reason: "Role not found",
            }),
          );
        }
      }

      const schemaByRole = roleIdParam
        ? await getSchemaOverviewByRole({
            roleId: roleIdParam || "public",
            schema,
            services: context.services,
            includeSystemCollections: true,
          })
        : schema;
      const types = generateTypes(schemaByRole, schemaTypeNameParam);

      return (
        res
          .status(200)
          .type("text/plain")
          // .type('application/typescript')
          // .attachment('types.d.ts')
          .send(types)
      );
    } catch (error) {
      console.error("Error sending file:", error);
      return next(error);
    }
  });
});
