import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = readFileSync(join(packageDir, "../../../../packages/dds-assets/src/catalog.ts"), "utf8");

writeFileSync(join(packageDir, "src/icons.ts"), catalog.replace("export const catalog:", "export const icons:"));
