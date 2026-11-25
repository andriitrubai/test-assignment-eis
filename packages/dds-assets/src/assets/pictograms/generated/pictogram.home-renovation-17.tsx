import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation17 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M47.0008 44.9256V25.9585L32 10.9844L20 21.9654M17 34.9429V48.9187H47.0008M31 48.9187V31.9481H40V44.9256M37.1473 61.481C51.2894 58.9896 62 46.7405 62 32C62 15.4948 48.4818 2 31.948 2C15.4142 2 2 15.4948 2 32C2 48.5052 15.4142 62 32.052 62M21.7886 32.7353C19.2505 35.269 15.1343 35.269 12.5962 32.7353C10.0581 30.2016 10.0581 26.0926 12.5962 23.5588C15.1343 21.0251 19.2505 21.0251 21.7886 23.5588C23.4892 25.2565 24.0497 27.6615 23.4704 29.826M15 28.1547L16.875 29.9516L20 26.9567"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation17.displayName = "Pictogram.HomeRenovation17";
