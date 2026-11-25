import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSwallow = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M50.8423 42.5143C36.1199 34.0143 32.5002 32.5 29.0002 36C25.5002 39.5 31.0518 45.1048 39.0002 53.0001C27.4775 46.3475 15.439 42.6153 18.4815 34.1083C18.8734 33.0125 18.5067 31.7248 17.4579 31.2203L17.0001 31.0001M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M53 31C36 31 32 32 32 26C32 20 38.1689 17.8633 49 15C35.61 15 23.2353 13.1699 21.7422 22.3892C21.5656 23.4796 20.6961 24.382 19.5916 24.382L17.7993 24.382C16.2533 24.382 15.0005 25.4561 15.0005 27.0022M12.9922 26.9933L14.995 26.9934"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSwallow.displayName = "Pictogram.Swallow";
