import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const directusUrl = process.env.DIRECTUS_URL ?? "http://localhost:8055";
const target = join(dirname(fileURLToPath(import.meta.url)), "../src/infra/directus/schema.graphql");

const websiteToken = process.env.WEBSITE_TOKEN?.trim();
const headers = websiteToken ? { authorization: `Bearer ${websiteToken}` } : {};

const response = await fetch(new URL("/server/specs/graphql/", directusUrl), { headers });

if (!response.ok) {
  throw new Error(`Directus answered ${response.status} for the GraphQL schema at ${directusUrl}`);
}

const schema = await response.text();

await writeFile(target, schema.endsWith("\n") ? schema : `${schema}\n`);

console.log(`Wrote ${target}`);
