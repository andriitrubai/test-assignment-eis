import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCl = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M64 32C64 49.673 49.673 64 32 64C14.327 64 0 49.673 0 32C0 14.327 32 32 32 32C32 32 56.2201 32 64 32Z"
      />
      <path fill="#0052b4" d="M0 32C0 14.327 14.327 0 32 0V32C32 32 11.1304 32 0 32Z" />
      <path
        fill="#f1f5f9"
        d="M19.0486 11.1304L21.1207 17.5076H27.8261L22.4014 21.4489L24.4734 27.8261L19.0486 23.8847L13.6239 27.8261L15.6959 21.4489L10.2711 17.5076H16.9765L19.0486 11.1304Z"
      />
    </Component>
  ),
});

FlagCl.displayName = "Flag.Cl";
