import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagDj = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#338af3"
        d="M29.2174 34.7826C29.2174 34.7826 9.39125 9.36812 9.3725 9.37263C15.1632 3.58175 23.1634 0 32 0C49.673 0 64 14.327 64 32L29.2174 34.7826Z"
      />
      <path
        fill="#6da544"
        d="M29.2174 32C29.2174 32 9.39125 54.6319 9.3725 54.6274C15.1632 60.4183 23.1634 64 32 64C49.673 64 64 49.673 64 32H29.2174Z"
      />
      <path
        fill="#f1f5f9"
        d="M9.3725 9.3725C-3.12425 21.8692 -3.12425 42.1306 9.3725 54.6275C14.5366 49.4634 19.5033 44.4967 32 32L9.3725 9.3725Z"
      />
      <path
        fill="#d80027"
        d="M12.9513 23.6521L15.0231 30.0291H21.7289L16.3041 33.9706L18.3759 40.3479L12.9513 36.4065L7.52639 40.3479L9.59864 33.9706L4.17389 30.0291H10.8791L12.9513 23.6521Z"
      />
    </Component>
  ),
});

FlagDj.displayName = "Flag.Dj";
