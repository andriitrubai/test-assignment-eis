import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCz = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M29.2174 32C29.2174 32 9.39125 54.6319 9.3725 54.6274C15.1632 60.4183 23.1634 64 32 64C49.673 64 64 49.673 64 32H29.2174Z"
      />
      <path
        fill="#0052b4"
        d="M9.3725 9.3725C-3.12425 21.8692 -3.12425 42.1306 9.3725 54.6275C14.5366 49.4634 19.5033 44.4967 32 32L9.3725 9.3725Z"
      />
    </Component>
  ),
});

FlagCz.displayName = "Flag.Cz";
