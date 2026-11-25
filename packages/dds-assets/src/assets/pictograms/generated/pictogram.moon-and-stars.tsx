import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMoonAndStars = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M43.1699 46.0211C45.5599 44.4824 47.5254 41.6442 48.9376 39.0569C26.9245 47.2975 19 25 37 15C29.5163 14.111 20.4532 17.8687 16.9889 24.2058C12.4504 32.492 15.9508 42.8411 24.7261 47.1267C29.2526 49.3379 34.3584 49.5202 38.8728 48.0499M15 11V13M49 21V23M11 45V47M15 17V19M49 27V29M11 51V53M19 15H17M53 25H51M15 49H13M13 15H11M47 25H45M9 49H7"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMoonAndStars.displayName = "Pictogram.MoonAndStars";
