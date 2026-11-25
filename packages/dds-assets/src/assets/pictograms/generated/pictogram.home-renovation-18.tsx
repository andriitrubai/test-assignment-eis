import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation18 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.5004 61.5C51.6037 59.0501 62.3301 46.7537 62.3301 31.9534C62.3301 15.3867 48.8967 1.95337 32.3301 1.95337C15.7634 1.95337 2.33008 15.3867 2.33008 31.9534C2.33008 48.52 15.7634 61.9534 32.3301 61.9534M45.5958 49H32.5958M45.5958 45V15H19.5958L19.5958 21M32.5958 49V40H37.5958V44M32.5958 49H19.5958V38M28.5958 28H41.5958M28.5958 32H41.5958M28.5958 36H41.5958M28.5958 24H41.5958M28.5958 20H41.5958M21.9989 32C19.4608 34.5337 15.5382 34.5337 13.0001 32C10.462 29.4662 10.462 25.5337 13.0001 23C15.5382 20.4662 19.6544 20.4662 22.1925 23C23.8931 24.6976 24.5781 26.8355 23.9989 29M15 28L17 30L20 26"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation18.displayName = "Pictogram.HomeRenovation18";
