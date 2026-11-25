import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPort = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M32 21V48M26 28H38M35 18.2545C34.8725 19.909 33.4067 21.1181 31.7497 20.9908C30.0926 20.8635 28.8817 19.4 29.0092 17.7455C29.1367 16.091 30.6025 14.8819 32.2595 15.0092C32.8331 15.0728 33.343 15.2637 33.7254 15.5819M19 36C19 43.201 24.799 49 32 49C39.201 49 45 43.201 45 36M48 39L45 36L42 39M16 38L19 35L22 38"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPort.displayName = "Pictogram.Port";
