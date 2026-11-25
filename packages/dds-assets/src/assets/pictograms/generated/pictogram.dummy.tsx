import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDummy = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M38.5692 29.8236C42.447 33.7013 42.447 39.9883 38.5692 43.866C34.6915 47.7437 28.4113 47.7437 24.5336 43.866C20.6559 39.9883 20.6559 33.7013 24.5336 29.8236M37.9399 36.8347C36.0992 37.3287 33.9742 37.613 31.5514 37.613C29.1287 37.613 27.0037 37.3287 25.163 36.8347M44.3757 33.424C49.5663 28.5852 48.8964 20.9515 45.0592 18.2378C40.0987 14.7187 36.9315 19.8214 31.5514 19.8214C26.1713 19.8214 23.0042 14.7187 18.0437 18.2378C14.2065 20.9515 13.5365 28.5852 18.7272 33.424M31.5514 32.5713C29.555 32.5713 27.9308 30.9471 27.9308 28.9507C27.9308 26.9543 29.555 25.3301 31.5514 25.3301C33.5478 25.3301 35.172 26.9543 35.172 28.9507"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDummy.displayName = "Pictogram.Dummy";
