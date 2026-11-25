import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWindTurbine = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M33.5191 23.2167C33.2487 23.4057 32.9321 23.5042 32.6094 23.4999C32.2868 23.4955 31.9726 23.3884 31.7067 23.1921C31.4407 22.9959 31.2351 22.7193 31.1157 22.3975C30.9963 22.0756 30.9686 21.723 31.036 21.3842C31.1035 21.0454 31.2631 20.7357 31.4946 20.4944C31.7261 20.2531 32.0191 20.091 32.3366 20.0286C32.654 19.9662 32.9815 20.0064 33.2776 20.144C33.5737 20.2817 33.8251 20.5106 34 20.8017M33.7609 23.0859L42 37.3564L41.1807 25.9373L39.2847 24.6535M31.3796 20.263L16.1524 13L23.5168 22.0523L25.8508 22.0575M34.0733 20.7828L43.9535 8.19789L33.7051 12.8656L33.2847 15.0783M25 53H39M33.5 29L35 53H29L31 20.5"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWindTurbine.displayName = "Pictogram.WindTurbine";
