import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSun2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M43 32.0002C43 38.0733 38.0731 43.0002 32 43.0002C25.927 43.0002 21 38.0733 21 32.0002C21 25.9272 25.927 21.0002 32 21.0002C35.7893 21.0002 39.1424 22.9248 41.1182 25.8416M32 11.0132V17.0161M32 47.0131V51.075M47.9334 16.1168L43 21.0004M21 43.0002L17.0554 47.0131M53.0039 32.0002H47.9924M20.8857 31.9242H10.9961M46.9795 47.004L43 43.0002M19.0131 18.9787L15.009 15.0535"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSun2.displayName = "Pictogram.Sun2";
