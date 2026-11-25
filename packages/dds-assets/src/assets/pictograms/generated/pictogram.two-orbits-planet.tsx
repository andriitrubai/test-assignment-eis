import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTwoOrbitsPlanet = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M25.023 44.1386C30.8097 47.4756 38.3304 46.2658 42.7562 40.963C47.7061 35.0251 46.8996 26.1938 40.9617 21.2438C35.0237 16.2939 26.1925 17.1004 21.2425 23.0383C17.0587 28.0588 16.8304 34.4391 20.5 39.5M28.1197 36.7076C17.6197 32.9476 10.1397 27.8976 11.0797 25.0176C11.5897 23.4576 14 23 17 23M49.1168 33C51.8972 35.7694 53.36 38.3742 52.924 40.2798C52.1103 43.8305 44.9609 43.8442 36 40.6773M46.9999 21C46.9999 21 51.0854 18.3903 52.7734 21.111C54.4614 23.8317 46.5342 30.6813 35.0601 36.4197C23.5859 42.158 12.8394 45.7666 11 42C9.58878 39.1103 14.9999 35 14.9999 35"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTwoOrbitsPlanet.displayName = "Pictogram.TwoOrbitsPlanet";
