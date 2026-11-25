import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramManor = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M41 23L32 11L21 27V49M21 27H43V49M47.0181 27H53M39 15H47.5L53 27V49H47M25 15H17L11 27V49H17M11 27H17M15 31H17V35M25 31H27V35M31 31H33V35M37 31H39V35M47 31H49V35M15 39H17V43M25 39H27V43M31 39H33V43M37 39H39V43M47 39H49V43M41 53H23L27 47H37L39 49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramManor.displayName = "Pictogram.Manor";
