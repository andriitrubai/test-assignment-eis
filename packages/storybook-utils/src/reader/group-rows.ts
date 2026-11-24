export type RowGroup<Row> = {
  name: string;
  rows: Row[];
};

export const groupRows = <Row extends { segments: readonly string[] }>(
  rows: readonly Row[],
  depth = 1,
): RowGroup<Row>[] => {
  const groups = new Map<string, Row[]>();
  for (const row of rows) {
    const name = row.segments.slice(0, Math.min(depth, Math.max(row.segments.length - 1, 1))).join(".");
    groups.set(name, [...(groups.get(name) ?? []), row]);
  }
  return [...groups].map(([name, items]) => ({ name, rows: items }));
};
