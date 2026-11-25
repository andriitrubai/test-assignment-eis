import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCloudServer = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M27 33C22.9841 33 18.838 33 17.5094 33C13.3432 33 10.6921 30.7599 11.0287 27.3691C11.3353 24.2782 13.704 22.8581 16.3311 23.0112M21.3877 26.5366C20.326 22.9364 21.3877 18.5321 25.2806 16.1867C29.4761 13.6587 34.6648 15.0963 37.1307 21.2063C41.155 18.4833 46.3722 21.5109 46.0297 27.1336C47.4624 24.9466 50.6362 24.5811 52.3486 26.9813C53.8099 29.0281 52.7368 33 49.8884 33H46.395C46.395 33 41.0924 33 37.4848 33M29 29L32 23L35 29M32 29V39M20 38V37H32M44 38V37H37M17 41H23V47H17V44.9999M41 41H47V47H41V44.9999M29 43H35V49H29V46.9999"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCloudServer.displayName = "Pictogram.CloudServer";
