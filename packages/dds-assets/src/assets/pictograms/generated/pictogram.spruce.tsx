import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSpruce = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.2001 61.5466C53.5145 58.6772 64.4156 43.1189 61.5398 26.8026C58.664 10.4864 43.1142 -0.415877 26.7998 2.46028C10.4854 5.32966 -0.415601 20.888 2.46022 37.2042C4.98418 51.5512 17.4551 62.0135 32.0237 62M34.9997 53.04H28.9997V47.0052H14.9997L24.9997 37.0041H16.9997L24.9997 27.0029L19.0003 27.0029L28.9991 15.0015M32.0009 11.001L45.0009 27.0028H39L47.0009 37.004H39.0009L49.0009 47.0051H35.0009V49.0053"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSpruce.displayName = "Pictogram.Spruce";
