import {
  type ConditionColumn,
  type ThemeColumn,
  type TokenRow,
  compareByLength,
  indexTokens,
  readStyles,
  readTokens,
} from "@eis/storybook-utils";
import { ddsPreset } from "../../preset";

const theme = ddsPreset.theme ?? {};

const categoryTree = (source: object | undefined, category: string): object =>
  (source as Record<string, object> | undefined)?.[category] ?? {};

const categories = (source: object | undefined) => Object.keys(source ?? {});

export const primitiveTokens = (category: string) => readTokens(category, categoryTree(theme.tokens, category));

export const semanticTokens = (category: string) => readTokens(category, categoryTree(theme.semanticTokens, category));

export const byLength = (rows: readonly TokenRow[]) => [...rows].sort(compareByLength);

export const inGroup = (rows: readonly TokenRow[], ...groups: string[]) =>
  rows.filter((row) => groups.includes(row.segments[0] ?? ""));

export const outsideGroup = (rows: readonly TokenRow[], ...groups: string[]) =>
  rows.filter((row) => !groups.includes(row.segments[0] ?? ""));

export const inSubgroup = (rows: readonly TokenRow[], group: string, subgroup: string) =>
  rows.filter((row) => row.segments[0] === group && row.segments[1] === subgroup);

export const subgroups = (rows: readonly TokenRow[], group: string) => [
  ...new Set(inGroup(rows, group).map((row) => row.segments[1] ?? "")),
];

export const tokenIndex = indexTokens([
  ...categories(theme.tokens).flatMap(primitiveTokens),
  ...categories(theme.semanticTokens).flatMap(semanticTokens),
]);

export const brandThemeColumns: ThemeColumn[] = [
  { name: "bay (default)", rows: inGroup(semanticTokens("colors"), "theme") },
  ...Object.entries(ddsPreset.themes ?? {}).map(([name, definition]) => ({
    name,
    rows: readTokens("colors", categoryTree(definition.semanticTokens, "colors")),
  })),
];

export const colorModeColumns: ConditionColumn[] = [
  { key: "_bold", label: "Bold", scope: { "data-color-mode": "bold" } },
  { key: "_dark", label: "Dark", scope: { "data-color-mode": "dark" } },
];

export const deviceColumns: ConditionColumn[] = [
  { key: "xs", label: "Tablet (xs)" },
  { key: "lg", label: "Desktop (lg)" },
];

export const wideDeviceColumns: ConditionColumn[] = [...deviceColumns, { key: "xl", label: "Desktop wide (xl)" }];

export const textStyles = readStyles(theme.textStyles ?? {});

export const layerStyles = readStyles(theme.layerStyles ?? {});

export const breakpoints: Record<string, string> = theme.breakpoints ?? {};

export const conditions = Object.entries(ddsPreset.conditions?.extend ?? {}).map(([name, selector]) => ({
  name,
  selector: String(selector),
}));
