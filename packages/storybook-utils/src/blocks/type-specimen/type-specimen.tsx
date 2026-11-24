import { Unstyled } from "@storybook/addon-docs/blocks";
import type { CSSProperties } from "react";
import { css } from "../../../styled-system/css";
import { formatValue } from "../../reader";
import { codeStyle, mutedStyle, nameStyle } from "../shared";

const rootStyle = css({
  display: "grid",
  gap: "3",
  paddingBlock: "4",
  borderBottomWidth: "1px",
  borderColor: "gray.200",
});

const sampleStyle = css({ margin: "0", color: "gray.900", overflowWrap: "anywhere" });

const propertiesStyle = css({
  display: "grid",
  gridTemplateColumns: "max-content 1fr",
  columnGap: "4",
  rowGap: "1",
  margin: "0",
  fontSize: "xs",
  "& dd": { margin: "0" },
});

export type TypeSpecimenProps = {
  name: string;
  style: CSSProperties;
  properties: Record<string, unknown>;
  description?: string;
  sample?: string;
};

export const TypeSpecimen = ({
  name,
  style,
  properties,
  description,
  sample = "The quick brown fox jumps over the lazy dog",
}: TypeSpecimenProps) => (
  <Unstyled>
    <div className={rootStyle}>
      <div className={nameStyle}>{name}</div>
      <p className={sampleStyle} style={style}>
        {sample}
      </p>
      <dl className={propertiesStyle}>
        {Object.entries(properties).map(([property, value]) => (
          <div key={property} style={{ display: "contents" }}>
            <dt className={mutedStyle}>{property}</dt>
            <dd>
              <code className={codeStyle}>{formatValue(value)}</code>
            </dd>
          </div>
        ))}
      </dl>
      {description === undefined ? null : <div className={mutedStyle}>{description}</div>}
    </div>
  </Unstyled>
);
