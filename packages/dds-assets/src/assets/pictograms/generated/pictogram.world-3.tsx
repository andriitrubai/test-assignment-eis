import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWorld3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M35.0268 61.8511C34.0253 61.9526 33.0102 62 31.9883 62C15.4216 62 1.98828 48.5666 1.98828 32C1.98828 15.4333 15.4216 2 31.9883 2C48.5549 2 61.9883 15.4333 61.9883 32C61.9883 33.0489 61.9341 34.0843 61.8259 35.1062M48.7309 28.2306C48.0812 18.9999 45.0697 11.0751 40.8062 6.41915M23.1636 57.5808C18.3316 52.3022 15.1103 42.821 15.1103 31.9999C15.1103 21.1788 18.3316 11.6977 23.1636 6.41915M31.9883 5.10631V35.1063M4.80351 31.9999H35.0945M11.3003 48.553H28.2391M11.3003 15.4468H52.6831M47.506 62.0066C39.5069 62.0066 33.0237 55.5234 33.0237 47.5243C33.0237 39.5252 39.5069 33.0421 47.506 33.0421C55.5051 33.0421 61.9883 39.5252 61.9883 47.5243C61.9883 53.5203 58.3407 58.6704 53.1433 60.8698M47.506 36.1416V47.5177L54.7472 51.6594"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWorld3.displayName = "Pictogram.World3";
