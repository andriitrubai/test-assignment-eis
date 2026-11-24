import { toPixels } from "./compare-by-length";

export const lengthRatios = (rows: readonly { token: string; value: unknown }[]): ReadonlyMap<string, number> => {
  const lengths = rows.flatMap((row) => {
    const pixels = toPixels(row.value);
    return pixels === undefined ? [] : [[row.token, pixels] as const];
  });
  const max = Math.max(0, ...lengths.map(([, pixels]) => pixels));
  return new Map(lengths.map(([token, pixels]) => [token, max === 0 ? 0 : pixels / max]));
};
