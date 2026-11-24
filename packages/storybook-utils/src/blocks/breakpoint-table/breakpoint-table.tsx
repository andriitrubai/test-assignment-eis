import { Unstyled } from "@storybook/addon-docs/blocks";
import { toPixels } from "../../reader";
import { codeStyle, nameStyle, tableStyle, tableWrapperStyle } from "../shared";

export type BreakpointTableProps = {
  breakpoints: Record<string, string>;
};

const describeRange = (min: number, next: number | undefined) =>
  next === undefined ? `${min}px and wider` : `${min}px to ${next - 1}px`;

export const BreakpointTable = ({ breakpoints }: BreakpointTableProps) => {
  const sorted = Object.entries(breakpoints)
    .map(([name, value]) => ({ name, value, pixels: toPixels(value) ?? 0 }))
    .sort((a, b) => a.pixels - b.pixels);
  const rows = [{ name: "base", value: "0px", pixels: 0 }, ...sorted];
  return (
    <Unstyled>
      <div className={tableWrapperStyle}>
        <table className={tableStyle}>
          <thead>
            <tr>
              <th scope="col">Condition</th>
              <th scope="col">Min width</th>
              <th scope="col">Range</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, position) => (
              <tr key={row.name}>
                <th scope="row" className={nameStyle}>
                  {row.name}
                </th>
                <td>
                  <code className={codeStyle}>{row.value}</code>
                </td>
                <td>{describeRange(row.pixels, rows[position + 1]?.pixels)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Unstyled>
  );
};
