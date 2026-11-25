import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { format, resolveConfig } from "prettier";
import { type AssetKind, type Component, transform } from "./transform.ts";

type SourceAsset = { kind: AssetKind; name: string; figmaName: string; description: string; group: string };

type Generated = { asset: SourceAsset; component: Component };

const sourceDirs: Record<AssetKind, string> = { icon: "icons", pictogram: "pictograms", flag: "flags" };

const kindOrder: AssetKind[] = ["icon", "pictogram", "flag"];

const typeNames: Record<AssetKind, string> = { icon: "Icon", pictogram: "Pictogram", flag: "Flag" };

const keywordsPrefix = /^Illustrate facts, topics, or actions like:\s*/;

const packageRoot = resolve(import.meta.dirname, "..");

const defaultSource = resolve(packageRoot, "../../.figma/dds-assets/svg");

const readManifest = async (source: string): Promise<SourceAsset[]> => {
  try {
    return JSON.parse(await readFile(join(source, "manifest.json"), "utf8")) as SourceAsset[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    throw new Error(
      `No SVG sources in ${source}. Export the library with the Figma plugin and run "node .figma/dds-assets/import.ts" first.`,
      { cause: error },
    );
  }
};

const main = async (): Promise<void> => {
  const { values } = parseArgs({ options: { from: { type: "string" }, out: { type: "string" } } });
  const source = values.from ? resolve(values.from) : defaultSource;
  const out = values.out ? resolve(values.out) : join(packageRoot, "src");
  const assets = await readManifest(source);

  const errors: string[] = [];
  const generated: Generated[] = [];
  for (const asset of assets) {
    try {
      const svg = await readFile(join(source, sourceDirs[asset.kind], `${asset.name}.svg`), "utf8");
      generated.push({ asset, component: transform(asset, svg) });
    } catch (error) {
      errors.push(`${asset.kind}/${asset.name}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (errors.length > 0) throw new Error(`Generation failed:\n${errors.join("\n")}`);

  const files = new Map<string, string>();
  const metaExports: string[] = [];
  const catalogEntries: string[] = [];
  for (const kind of kindOrder) {
    const items = generated
      .filter((item) => item.asset.kind === kind)
      .sort((a, b) => a.asset.name.localeCompare(b.asset.name, "en"));
    const typeName = typeNames[kind];
    const dir = join("assets", sourceDirs[kind], "generated");

    for (const { component } of items) {
      files.set(join(dir, `${component.fileName}.tsx`), component.source);
      catalogEntries.push(`  ${JSON.stringify(component.displayName)}: ${JSON.stringify(component.markup)},`);
    }

    files.set(
      join(dir, "index.namespace.ts"),
      [
        'import type { ComponentProps } from "react";',
        ...items.map(({ component }) => `import type { ${component.exportName} } from "./${component.fileName}";`),
        "",
        ...items.map(
          ({ component }) => `export { ${component.exportName} as ${component.alias} } from "./${component.fileName}";`,
        ),
        ...items.map(
          ({ component }) => `
export namespace ${component.alias} {
  export type Props = ComponentProps<typeof ${component.exportName}>;
}`,
        ),
      ].join("\n"),
    );

    metaExports.push(
      `export const ${kind}Meta: Record<${typeName}Name, AssetMeta> = ${JSON.stringify(
        Object.fromEntries(
          items.map(({ asset }) => [
            asset.name,
            { title: asset.figmaName, keywords: asset.description.replace(keywordsPrefix, ""), group: asset.group },
          ]),
        ),
      )};`,
    );

    files.set(
      join(dir, "names.ts"),
      `export const ${kind}Names = ${JSON.stringify(items.map(({ asset }) => asset.name))} as const;

export type ${typeName}Name = (typeof ${kind}Names)[number];
`,
    );
  }

  files.set("catalog.ts", `export const catalog: Record<string, string> = {\n${catalogEntries.join("\n")}\n};\n`);

  files.set(
    join("stories", "generated", "meta.ts"),
    `${kindOrder.map((kind) => `import type { ${typeNames[kind]}Name } from "../../assets/${sourceDirs[kind]}/generated/names";`).join("\n")}

export type AssetMeta = { title: string; keywords: string; group: string };

${metaExports.join("\n\n")}
`,
  );

  const options = await resolveConfig(join(out, "index.ts"));
  for (const kind of kindOrder) {
    await rm(join(out, "assets", sourceDirs[kind], "generated"), { recursive: true, force: true });
  }
  await rm(join(out, "stories", "generated"), { recursive: true, force: true });
  for (const [path, content] of files) {
    const target = join(out, path);
    await mkdir(resolve(target, ".."), { recursive: true });
    await writeFile(target, await format(content, { ...options, filepath: target }));
  }

  console.log(`Generated ${generated.length} components, ${files.size} files in ${out}`);
};

await main();
