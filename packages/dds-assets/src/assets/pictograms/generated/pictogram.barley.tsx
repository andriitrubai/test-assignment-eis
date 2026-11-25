import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBarley = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M32 36C32 31.1022 28.8935 27.5902 24.0218 28.0385C23.8445 33.2896 24.7155 34.8792 27.8529 35.3887M32 53V26.5C36.6086 24.0705 36.2605 18.9605 32.288 16.2671C28.6945 19.6508 28.4035 21.7488 29.7163 23.9143M32 10.5825V16.2603M24 22V27.6778M32 39C32 34.3955 34.587 31.0939 39.9829 31.5154C39.9829 36.2156 38.8901 38.0804 36.064 38.438M40 26.2086V31.5729M32 47.2313C32 42.1919 26.4042 38.5784 22 39.0397C22 45.3791 25.4146 47.4758 28.2509 48M22 33.585V39.2628M32 51.2826C32 46.2118 37.2659 42.5757 42 43.0399C42 49.5525 38.9139 51.4725 35.8652 52M42 38V43.6846"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBarley.displayName = "Pictogram.Barley";
