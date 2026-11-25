import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCa = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M64 32C64 19.3132 56.6169 8.35123 45.913 3.17523V60.8246C56.6169 55.6487 64 44.6867 64 32Z"
      />
      <path fill="#d80027" d="M0 32C0 44.6867 7.38313 55.6487 18.087 60.8247V3.17523C7.38313 8.35123 0 19.3132 0 32Z" />
      <path
        fill="#d80027"
        d="M37.5653 36.1739L43.1304 33.3912L40.3479 32V29.2174L34.7826 32L37.5653 26.4347H34.7826L32 22.2609L29.2174 26.4347H26.4348L29.2174 32L23.6521 29.2174V32L20.8696 33.3912L26.4348 36.1739L25.0435 38.9565H30.6088V43.1304H33.3913V38.9565H38.9565L37.5653 36.1739Z"
      />
    </Component>
  ),
});

FlagCa.displayName = "Flag.Ca";
