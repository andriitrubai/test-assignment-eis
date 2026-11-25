import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFlag = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M25 21V31L17.0009 30M17 34V15L26.0009 17C28.0311 17.3384 31.8777 17.2945 33.4815 16.0087L33.556 15.9477C35.1937 14.6416 37.3119 14.1003 39.376 14.4792L47.0009 16L47 37L39.376 36.2025C37.3119 35.8303 35.1937 36.3649 33.556 37.671L33.4815 37.732C31.8777 39.0178 29.8001 39.5592 27.7698 39.2208L17.0009 38V53M46.4829 23.0128L39.3839 21.7202C37.3198 21.3412 35.2016 21.8826 33.5639 23.1887L33.4895 23.2496C31.8788 24.5354 30.0298 25.3384 27.9996 25L28 31M21 23V30.2615M31 21V32M34 20V30M37 22V29M40 19V29M43 23V29M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFlag.displayName = "Pictogram.Flag";
