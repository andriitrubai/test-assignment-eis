import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTractor = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M29 29H42.401C44.9391 29 47 30.5984 47 32.5669V33M27 19L31 29M15 29V19H29M39 28.36V25M32 39H37M11 37.2624C12.3441 33.6235 16.1945 31 20.7423 31C26.4017 31 31 35.0791 31 40.1195C31 40.416 30.9798 40.7035 30.9495 41M29.5 35H41M13.1396 43.373C12.3746 39.5855 14.8303 35.8925 18.6272 35.1369C22.4241 34.3813 26.1076 36.8276 26.8632 40.6245C27.6188 44.4214 25.1726 48.105 21.3757 48.8606C19.09 49.3234 16.8326 48.6055 15.2364 47.1321M19.9967 41.9562V42.0318M41.0977 44.9838C40.5573 42.2723 42.3135 39.638 45.0153 39.0977C47.7172 38.5573 50.3611 40.3135 50.9015 43.0153C51.4418 45.7268 49.6857 48.3611 46.9838 48.9015C45.3434 49.2296 43.7416 48.7181 42.603 47.6664M45.9996 43.961V44.0382"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTractor.displayName = "Pictogram.Tractor";
