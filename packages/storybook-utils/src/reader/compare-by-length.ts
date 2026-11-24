const units: Record<string, number> = { px: 1, rem: 16, em: 16 };

export const toPixels = (value: unknown): number | undefined => {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return undefined;
  const match = /^(-?\d*\.?\d+)(px|rem|em)$/.exec(value.trim());
  if (!match) return undefined;
  const [, amount, unit] = match;
  return Number(amount) * (units[unit ?? "px"] ?? 1);
};

export const compareByLength = (a: { value: unknown }, b: { value: unknown }) => {
  const left = toPixels(a.value);
  const right = toPixels(b.value);
  if (left === undefined || right === undefined) return Number(left === undefined) - Number(right === undefined);
  return left - right;
};
