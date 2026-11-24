import { Unstyled } from "@storybook/addon-docs/blocks";
import { css } from "../../../styled-system/css";
import { type TokenIndex, type TokenRow, formatValue, resolveReferences } from "../../reader";
import { nameStyle, tableStyle, tableWrapperStyle } from "../shared";
import { Swatch } from "../swatch";

const srOnly = css({ srOnly: true });

export type ThemeColumn = {
  name: string;
  rows: readonly TokenRow[];
};

export type ThemeMatrixProps = {
  themes: readonly ThemeColumn[];
  index: TokenIndex;
};

export const ThemeMatrix = ({ themes, index }: ThemeMatrixProps) => {
  const paths = [...new Set(themes.flatMap((theme) => theme.rows.map((row) => row.path)))];
  const values = themes.map((theme) => new Map(theme.rows.map((row) => [row.path, formatValue(row.value)])));
  return (
    <Unstyled>
      <div className={tableWrapperStyle}>
        <table className={tableStyle}>
          <thead>
            <tr>
              <th scope="col">Role</th>
              {themes.map((theme) => (
                <th key={theme.name} scope="col">
                  {theme.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paths.map((path) => (
              <tr key={path}>
                <th scope="row" className={nameStyle}>
                  {path}
                </th>
                {values.map((themeValues, column) => {
                  const value = themeValues.get(path);
                  return (
                    <td key={themes[column]?.name}>
                      {value === undefined ? null : (
                        <>
                          <Swatch color={resolveReferences(value, index)} label={value} />
                          <span className={srOnly}>{value}</span>
                        </>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Unstyled>
  );
};
