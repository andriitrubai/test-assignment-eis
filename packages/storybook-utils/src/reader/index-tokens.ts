export type TokenIndex = ReadonlyMap<string, string>;

export const indexTokens = (rows: readonly { token: string; cssVar: string }[]): TokenIndex =>
  new Map(rows.map((row) => [row.token, row.cssVar]));
