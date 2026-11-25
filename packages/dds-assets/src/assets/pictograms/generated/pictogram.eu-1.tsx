import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEu1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M28.7577 38.2545H22.5526V25.6026H28.7577M22.5526 31.9321L27.2081 31.9388M32.8989 25.6095V34.0394C32.8989 36.3673 34.753 38.2545 37.0401 38.2545C39.3272 38.2545 41.1813 36.3673 41.1813 34.0394V25.6095M31.7621 10.864H31.9719M21.4226 13.7359L21.6053 13.6327M13.8846 21.4841L13.9929 21.305M11.1644 32.0353V31.8217M13.9929 42.559L13.8846 42.373M21.6053 50.2314L21.4226 50.1212M31.9719 53H31.7621M42.3046 50.1212L42.1287 50.2314M49.8425 42.373L49.7411 42.559M52.5627 31.8217V32.0353M49.7411 21.305L49.8425 21.4841M42.1287 13.6327L42.3046 13.7359"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEu1.displayName = "Pictogram.Eu1";
