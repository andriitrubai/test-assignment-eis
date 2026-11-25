import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChurch1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M24.8108 33H39.0429M25 24.9999H28.7292M39 24.9999H35C35 23.3441 33.6558 22 32 22C30.3442 22 29 23.3442 29 25M26.5043 47.6894C26.5043 44.6263 28.9884 42.1361 32.0577 42.1361C35.1208 42.1361 37.6111 44.6201 37.6111 47.6894M26.5042 53V47.6956C26.5042 46.1516 25.2528 44.9065 23.715 44.9065C22.1773 44.9065 20.9259 46.1578 20.9259 47.6956V53M43.1892 53V47.6956C43.1892 46.1516 41.9379 44.9065 40.4001 44.9065C38.8623 44.9065 37.6109 46.1578 37.6109 47.6956V53M27 33V41M23.5282 41.42V42.3725M40.369 41.42V42.3725M32 37V39M32 7V9M32 27V29M37 26V29M27 26V29M37 33V41M28 20L32.0637 11.6733L36 20.0001"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChurch1.displayName = "Pictogram.Church1";
