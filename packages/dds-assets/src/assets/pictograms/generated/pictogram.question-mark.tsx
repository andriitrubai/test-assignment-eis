import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramQuestionMark = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.2002 61.5466C53.5146 58.6772 64.4156 43.1189 61.5398 26.8027C58.6707 10.4864 43.1142 -0.415877 26.7999 2.46028C10.4855 5.32966 -0.415601 20.888 2.46022 37.2042C4.98418 51.5512 17.4551 62.0135 32.0237 62M20 25.4014C20 18.5492 25.3755 13.0013 32 13.0013C38.6311 13.0013 44 18.556 44 25.4014C44 30.679 40.763 35.3821 35.9368 37.1188C33.5368 38.0311 31.9608 40.4097 31.9935 43.0519V44.0048M32 48.0053V51.1111"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramQuestionMark.displayName = "Pictogram.QuestionMark";
