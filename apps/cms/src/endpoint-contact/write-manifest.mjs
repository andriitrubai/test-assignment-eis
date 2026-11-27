import { readFileSync, writeFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync("package.json", "utf8"));

// Directus mounts a local endpoint at /<package name>. The workspace package stays scoped.
manifest.name = "contact";

writeFileSync("../../extensions/endpoint-contact/package.json", `${JSON.stringify(manifest, null, 2)}\n`);
