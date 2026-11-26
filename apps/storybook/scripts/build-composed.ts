import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = join(projectRoot, "../..");
const outDir = join(projectRoot, "dist");

const parts: [source: string, target: string][] = [
  ["apps/storybook/storybook-static", "."],
  ["packages/dds-core/storybook-static", "core"],
  ["packages/dds-ui/storybook-static", "ui"],
  ["packages/dds-assets/storybook-static", "assets"],
  ["packages/dds-branding/storybook-static", "branding"],
  ["apps/web/storybook-static", "web"],
];

rmSync(outDir, { recursive: true, force: true });

for (const [source, target] of parts) {
  const from = join(workspaceRoot, source);

  if (!existsSync(from)) {
    throw new Error(`Missing ${source}: run build-storybook for that project first.`);
  }

  cpSync(from, join(outDir, target), { recursive: true });
}

console.log(`Composed Storybook written to ${outDir}`);
