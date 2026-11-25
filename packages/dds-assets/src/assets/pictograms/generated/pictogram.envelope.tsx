import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEnvelope = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5666 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 61.9999 32 61.9999M11 25.0035V43H53V21H11M53 43L39 34M11 43L25 34M49 25L31.4788 33L15 25"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEnvelope.displayName = "Pictogram.Envelope";
