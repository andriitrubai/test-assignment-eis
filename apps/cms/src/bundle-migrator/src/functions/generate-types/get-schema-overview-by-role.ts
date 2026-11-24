/* eslint-disable @typescript-eslint/no-non-null-assertion */
import type { ExtensionsServices, SchemaOverview } from "@directus/types";

type PermissionRow = {
  collection: string;
  action: string;
  fields?: string[] | null;
  policy?: string;
};

type GetSchemaOverviewByRoleOptions = {
  roleId: string;
  schema: SchemaOverview;
  services: ExtensionsServices;
  includeSystemCollections?: boolean;
};

export const getSchemaOverviewByRole = async ({
  roleId,
  schema,
  services,
  includeSystemCollections = false,
}: GetSchemaOverviewByRoleOptions): Promise<SchemaOverview> => {
  const { PoliciesService, PermissionsService } = services;

  const policiesService = new PoliciesService({
    schema,
  });

  const permissionsService = new PermissionsService({
    schema,
  });

  const policies = await policiesService.readByQuery({
    filter: {
      roles: {
        role:
          roleId === "public"
            ? {
                _null: true,
              }
            : {
                _eq: roleId,
              },
      },
    },
    limit: -1,
  });

  if (policies.find((policy) => policy.admin_access)) {
    return schema;
  }

  const policyIds = policies.map((policy) => policy.id);

  if (policyIds.length === 0) {
    return {
      ...schema,
      collections: {},
      relations: [],
    };
  }

  const permissions = (await permissionsService.readByQuery({
    fields: ["collection", "action", "fields", "policy"],
    filter: {
      _and: [
        {
          action: {
            _eq: "read",
          },
        },
        {
          policy: {
            _in: policyIds,
          },
        },
      ],
    },
    limit: -1,
  })) as PermissionRow[];

  return filterSchemaOverviewByReadPermissions({
    schema,
    permissions,
    includeSystemCollections,
  });
};

const filterSchemaOverviewByReadPermissions = ({
  schema,
  permissions,
  includeSystemCollections,
}: {
  schema: SchemaOverview;
  permissions: PermissionRow[];
  includeSystemCollections: boolean;
}): SchemaOverview => {
  const allowedFieldsByCollection = buildAllowedFieldsByCollection(permissions);

  const collections = Object.fromEntries(
    Object.entries(schema.collections)
      .filter(([collection]) => {
        if (!includeSystemCollections && collection.startsWith("directus_")) {
          return false;
        }

        return allowedFieldsByCollection.has(collection);
      })
      .map(([collection, overview]) => {
        const allowedFields = allowedFieldsByCollection.get(collection);

        if (!allowedFields || allowedFields.has("*")) {
          return [collection, overview];
        }

        return [
          collection,
          {
            ...overview,
            fields: Object.fromEntries(Object.entries(overview.fields).filter(([field]) => allowedFields.has(field))),
          },
        ];
      }),
  );

  const relations = schema.relations.filter((relation) => {
    const sourceCollection = collections[relation.collection];

    if (!sourceCollection) {
      return false;
    }

    if (!sourceCollection.fields[relation.field]) {
      return false;
    }

    if (relation.related_collection && !collections[relation.related_collection]) {
      return false;
    }

    if (
      relation.related_collection &&
      relation.meta?.one_field &&
      collections[relation.related_collection] &&
      !collections[relation.related_collection]!.fields[relation.meta.one_field]
    ) {
      return false;
    }

    return true;
  });

  return {
    ...schema,
    collections,
    relations,
  };
};

const buildAllowedFieldsByCollection = (permissions: PermissionRow[]): Map<string, Set<string>> => {
  const map = new Map<string, Set<string>>();

  for (const permission of permissions) {
    if (permission.action !== "read") continue;
    if (!permission.collection) continue;

    const existing = map.get(permission.collection) ?? new Set<string>();

    for (const field of permission.fields ?? []) {
      existing.add(field);
    }

    if (existing.has("*")) {
      map.set(permission.collection, new Set(["*"]));
    } else {
      map.set(permission.collection, existing);
    }
  }

  return map;
};
