import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWindmill = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 62 32 62M22.9985 49V34M20.9991 49H42.9991M40.9991 49V34M33.0362 44.9892V39H37.1711V44.9892M26.9991 36V30H30.9991V36M36.9991 20L45.9991 11L49.9991 15L40.9991 24M18.9991 45L16.9991 47L13.8292 43.5587L19.9991 38M22.9991 24L13.9991 15L17.9991 11L26.9991 20M43.9988 38L50.1695 43.5587L46.9992 47L44.9988 45M24.9991 53.0792V50M28.9991 53H38.9991V50M42.9096 30.7615L31.9987 20L21.0846 30.7615"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWindmill.displayName = "Pictogram.Windmill";
