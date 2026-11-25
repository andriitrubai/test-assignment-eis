import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramIdCard = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M53 38.0187V21.9907C53 19.7664 51.3125 18 49.1875 18H14.8125C12.6875 18 11 19.7664 11 21.9907V42.0093C11 44.2336 12.6875 46 14.8125 46H49.1875C51.3125 46 53 44.2336 53 42.0093M26.9865 26.9932C26.9865 29.219 25.219 30.9865 22.9932 30.9865C20.7675 30.9865 19 29.219 19 26.9932C19 24.7675 20.7675 23 22.9932 23M21.5714 41H29V37C29 37 27.0727 35 23 35C18.9273 35.0655 17 37 17 37M33 27H45M33 31H47M33 35H44M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramIdCard.displayName = "Pictogram.IdCard";
