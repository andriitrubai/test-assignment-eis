import type { ComponentType } from "react";
import type { AssetShowcaseItem } from "@eis/storybook-utils";
import { Flag, Icon, Pictogram } from "..";
import type { SvgAssetProps } from "../svg-base";
import { type AssetMeta, flagMeta, iconMeta, pictogramMeta } from "./generated/meta";

type Components = Record<string, ComponentType<SvgAssetProps>>;

const pascalCase = (name: string): string =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

const firstGroup = "General";

const groupRank = (group: string): string => (group === firstGroup ? "" : group);

const byGroup = (a: AssetShowcaseItem, b: AssetShowcaseItem): number =>
  groupRank(a.group ?? "").localeCompare(groupRank(b.group ?? ""), "en");

const createItems = <TName extends string>(
  namespace: string,
  names: readonly TName[],
  components: Components,
  meta: Record<TName, AssetMeta>,
): AssetShowcaseItem[] =>
  names
    .flatMap((name): AssetShowcaseItem[] => {
      const alias = pascalCase(name);
      const Component = components[alias];
      if (!Component) return [];
      const { title, keywords, group } = meta[name];
      return [
        {
          name: `${namespace}.${alias}`,
          title,
          keywords,
          group,
          preview: <Component />,
          code: `import { ${namespace} } from "@eis/dds-assets";\n\n<${namespace}.${alias} />`,
        },
      ];
    })
    .sort(byGroup);

export const iconItems = createItems("Icon", Icon.names, Icon as unknown as Components, iconMeta);

export const pictogramItems = createItems(
  "Pictogram",
  Pictogram.names,
  Pictogram as unknown as Components,
  pictogramMeta,
);

export const flagItems = createItems("Flag", Flag.names, Flag as unknown as Components, flagMeta);
