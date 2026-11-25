/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { writeFile } from "node:fs/promises";

import { FieldOverview, Relation, SchemaOverview } from "@directus/types";

type RelationIndex = Record<string, Relation & { kind: "direct" | "reverse" }>;
type GeoJsonType = "Geometry" | "Point" | "Polygon";

const buildRelationIndex = (relations: Relation[]): RelationIndex => {
  const index: RelationIndex = {};

  for (const r of relations) {
    // direct side (field exists in collection)
    index[`${r.collection}.${r.field}`] = {
      ...r,
      kind: "direct",
    };

    // reverse side (virtual field)
    if (r.related_collection && r.meta?.one_field) {
      index[`${r.related_collection}.${r.meta.one_field}`] = {
        ...r,
        kind: "reverse",
      };
    }
  }

  return index;
};

const isManyRelation = (
  relation: Relation & { kind: "direct" | "reverse" },
  collection: string,
  field: string,
): boolean => {
  const meta = relation.meta;
  if (!meta) return false;

  // reverse virtual field → always array
  if (relation.kind === "reverse") {
    return true;
  }

  // direct field → array ONLY if it is the ONE side
  return meta.one_collection === collection && meta.one_field === field;
};

const fieldToTs = (
  collection: string,
  field: FieldOverview,
  names: Record<string, string>,
  relations: RelationIndex,
  geoJsonTypes: Set<GeoJsonType>,
  schema: SchemaOverview,
): string => {
  const key = `${collection}.${field.field}`;
  const relation = relations[key];
  const nullable = field.nullable ? " | null" : "";

  if (relation) {
    const relatedCollections = [];

    if (relation.kind === "direct") {
      if (relation.related_collection) {
        relatedCollections.push(relation.related_collection);
      } else if (relation.meta?.one_allowed_collections) {
        relatedCollections.push(...relation.meta.one_allowed_collections);
      }
    } else {
      relatedCollections.push(relation.collection);
    }

    const relatedEntities = relatedCollections.map(
      (relatedCollection) => names[relatedCollection] ?? `${pascal(relatedCollection)}Entity`,
    );

    const isMany = isManyRelation(relation, collection, field.field);
    const relationPKey = relation.schema?.foreign_key_column;
    const relationPKeyType =
      relationPKey &&
      relatedCollections[0] &&
      schema.collections[relatedCollections[0]]?.fields[relationPKey]?.type === "integer"
        ? "number"
        : "string";

    if (isMany) {
      return `${relationPKeyType}[] | ${relatedEntities.join(" | ")}[]`;
    }

    return `${relationPKeyType} | ${relatedEntities.join(" | ")}${nullable}`;
  }

  let tsType: string;

  // scalar fallback
  switch (field.type) {
    case "integer":
    case "bigInteger":
    case "float":
      tsType = "number";
      break;

    case "boolean":
      tsType = "boolean";
      break;

    case "string":
    case "text":
    case "uuid":
    case "decimal":
      tsType = "string";
      break;

    case "json":
      tsType = "Json";
      break;

    case "date":
    case "timestamp":
    case "dateTime":
      tsType = "string";
      break;

    case "geometry":
      geoJsonTypes.add("Geometry");
      tsType = "Geometry";
      break;
    case "geometry.Point":
      geoJsonTypes.add("Point");
      tsType = "Point";
      break;
    case "geometry.Polygon":
      geoJsonTypes.add("Polygon");
      tsType = "Polygon";
      break;
    case "geometry.MultiPolygon":
      geoJsonTypes.add("Polygon");
      tsType = "Polygon[]";
      break;
    case "geometry.MultiPoint":
      geoJsonTypes.add("Point");
      tsType = "Point[]";
      break;
    case "geometry.LineString":
      geoJsonTypes.add("Point");
      tsType = "Point[]";
      break;
    case "geometry.MultiLineString":
      geoJsonTypes.add("Point");
      tsType = "Point[][]";
      break;

    default:
      tsType = "any";
      break;
  }

  return `${tsType}${nullable}`;
};

const pascal = (str: string) => {
  return str.replace(/(^|_)(\w)/g, (_match, _boundary, char: string) => char.toUpperCase());
};

export const generateTypes = (schema: SchemaOverview, schemaTypeName = "Schema"): string => {
  const names: Record<string, string> = {};
  const collectionsNames = Object.values(schema.collections).map((c) => c.collection);

  collectionsNames.sort((a, b) => a.localeCompare(b));

  // pass 1: entity names
  for (const c of collectionsNames) {
    names[c] = `${pascal(c)}Entity`;
  }

  const relationIndex = buildRelationIndex(schema.relations);
  const geoJsonTypes = new Set<GeoJsonType>();

  let result = "";

  result += collectionsNames
    .map((collectionName) => {
      const collection = schema.collections[collectionName]!;
      const name = names[collection.collection];

      const fieldsNames = Object.values(collection.fields).map((f) => f.field);
      fieldsNames.sort((a, b) => a.localeCompare(b));

      const fields = fieldsNames
        .map(
          (fieldName) =>
            `  ${fieldName}: ${fieldToTs(
              collection.collection,
              collection.fields[fieldName]!,
              names,
              relationIndex,
              geoJsonTypes,
              schema,
            )};`,
        )
        .join("\n");

      return `export interface ${name} {\n${fields}\n}`;
    })
    .join("\n\n");

  result += `\n\nexport type ${schemaTypeName} = {\n${Object.entries(names)
    .map(([key, value]) => `  ${key}: ${value}`)
    .join(";\n")};\n};\n`;

  return (
    `/* eslint-disable prettier/prettier */\n` +
    `/* eslint-disable @typescript-eslint/no-unused-vars */\n` +
    `/* eslint-disable @typescript-eslint/no-explicit-any */\n` +
    `/* eslint-disable spellcheck/spell-checker */\n` +
    `/* eslint-disable @typescript-eslint/ban-ts-comment */\n` +
    `// @ts-nocheck because it's generated file\n\n` +
    (geoJsonTypes.size > 0 ? `import type { ${[...geoJsonTypes].sort().join(", ")} } from 'geojson';\n\n` : "") +
    `export type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | {
      [key: string]: Json;
    };\n\n` +
    result
  );
};

export const generateTypesFile = async (schema: SchemaOverview, outFile: string): Promise<void> => {
  const types = generateTypes(schema);

  await writeFile(outFile, types);
};
