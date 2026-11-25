import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramShip2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.17 61.55C51.27 59.1 62 46.81 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M28 21H42M25 15H41V21H44L45 29M32 11H30V15M35 15V11M29 46.9999L21 42.9999L16 30L33 25M33 25V46.9999L44 42.9999L48 30L33 25ZM45.9993 48L46.9993 53H20.9993M17 53L19 47M21 17L15 15L21 13L17 11M18.1667 19.6667C18.1481 19.6667 18.1296 19.6668 18.1111 19.6671C16.3878 19.6968 15 21.103 15 22.8333C15 24.5822 16.4178 26 18.1667 26C19.9156 26 21.3333 24.5822 21.3333 22.8333M18.1111 19.6671H18.619V16.5"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramShip2.displayName = "Pictogram.Ship2";
