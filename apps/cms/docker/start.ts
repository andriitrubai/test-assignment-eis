import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const directusRoot = "/directus";
const snapshot = "/directus/eis/schema/snapshot.yaml";

const directus = (...args: string[]): void => {
  const result = spawnSync(process.execPath, ["cli.js", ...args], { cwd: directusRoot, stdio: "inherit" });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

directus("bootstrap");

if (existsSync(snapshot)) {
  directus("schema", "apply", "--yes", snapshot);
} else {
  console.log("No schema snapshot found, skipping schema apply.");
}

process.chdir(directusRoot);
createRequire(import.meta.url)(`${directusRoot}/docker-entrypoint.cjs`);
