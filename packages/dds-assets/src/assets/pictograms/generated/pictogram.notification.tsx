import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramNotification = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M35 46C33.3256 47.3333 30.6046 47.3333 29 46M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4085 2 2 15.4086 2 32C2 48.5914 15.4085 62 32 62M43.9991 42C45.4991 42 45.9991 41 45.9991 40C45.9991 39 45.4991 38 43.9991 38C42.9991 38 41.9991 37.0385 41.9991 35.9494V26C41.9991 21.031 37.9991 17 32.9991 17C27.9991 17 22.9991 20.6226 22.9991 26V36C22.9991 37 22.502 38.0001 21.0006 38C19.4991 38 18.9996 39 18.9991 40C18.9986 41 19.4991 42 21.0006 42H40"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramNotification.displayName = "Pictogram.Notification";
