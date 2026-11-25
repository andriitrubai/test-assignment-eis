import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramOnOff = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M26.0828 18C20.1796 20.3614 16 26.1564 16 32.9324C16 41.8036 23.1661 49 32 49C40.8338 49 48 41.8036 48 32.9324C48 26.1564 43.8272 20.3614 37.9171 18M32 29V15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramOnOff.displayName = "Pictogram.OnOff";
