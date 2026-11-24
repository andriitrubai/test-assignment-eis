import { Unstyled } from "@storybook/addon-docs/blocks";
import { css } from "../../../styled-system/css";
import { type TokenRow, formatValue } from "../../reader";
import { codeStyle, mutedStyle, nameStyle } from "../shared";
import { Swatch } from "../swatch";

const gridStyle = css({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(9rem, 1fr))",
  gap: "4",
  marginBlock: "4",
  padding: "0",
  listStyle: "none",
});

const itemStyle = css({ display: "flex", flexDirection: "column", gap: "1", fontSize: "xs" });

export type ColorSwatchGridProps = {
  rows: readonly TokenRow[];
};

export const ColorSwatchGrid = ({ rows }: ColorSwatchGridProps) => (
  <Unstyled>
    <ul className={gridStyle}>
      {rows.map((row) => (
        <li key={row.token} className={itemStyle}>
          <Swatch color={`var(${row.cssVar})`} size="lg" />
          <span className={nameStyle}>{row.path}</span>
          <code className={codeStyle}>{formatValue(row.value)}</code>
          {row.description === undefined ? null : <span className={mutedStyle}>{row.description}</span>}
        </li>
      ))}
    </ul>
  </Unstyled>
);
