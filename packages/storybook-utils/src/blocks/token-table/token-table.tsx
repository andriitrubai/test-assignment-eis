import { Unstyled } from "@storybook/addon-docs/blocks";
import type { ReactNode } from "react";
import { css } from "../../../styled-system/css";
import { type TokenRow, formatValue } from "../../reader";
import { codeStyle, mutedStyle, nameStyle, tableStyle, tableWrapperStyle } from "../shared";

const cellStyle = css({ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2" });

export type ConditionColumn = {
  key: string;
  label: string;
  scope?: Record<string, string>;
};

export type TokenTableProps = {
  rows: readonly TokenRow[];
  preview?: (row: TokenRow) => ReactNode;
  baseLabel?: string;
  conditions?: readonly ConditionColumn[];
};

export const TokenTable = ({ rows, preview, baseLabel = "Value", conditions = [] }: TokenTableProps) => {
  const hasDescription = rows.some((row) => row.description !== undefined);
  return (
    <Unstyled>
      <div className={tableWrapperStyle}>
        <table className={tableStyle}>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">{baseLabel}</th>
              {conditions.map((condition) => (
                <th key={condition.key} scope="col">
                  {condition.label}
                </th>
              ))}
              {hasDescription ? <th scope="col">Description</th> : null}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.token}>
                <th scope="row">
                  <div className={nameStyle}>{row.path}</div>
                  <code className={`${codeStyle} ${mutedStyle}`}>{row.cssVar}</code>
                </th>
                <td>
                  <div className={cellStyle}>
                    {preview?.(row)}
                    <code className={codeStyle}>{formatValue(row.value)}</code>
                  </div>
                </td>
                {conditions.map((condition) => (
                  <td key={condition.key}>
                    {condition.key in row.conditions ? (
                      <div className={cellStyle} {...condition.scope}>
                        {condition.scope === undefined ? null : preview?.(row)}
                        <code className={codeStyle}>{formatValue(row.conditions[condition.key])}</code>
                      </div>
                    ) : (
                      <span className={mutedStyle}>same as base</span>
                    )}
                  </td>
                ))}
                {hasDescription ? <td>{row.description}</td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Unstyled>
  );
};
