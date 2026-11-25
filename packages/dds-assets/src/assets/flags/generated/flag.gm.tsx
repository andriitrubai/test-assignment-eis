import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagGm = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#a2001d" d="M32 0C18.7706 0 7.41711 8.02825 2.54349 19.4783H61.4566C56.583 8.02825 45.2294 0 32 0Z" />
      <path
        fill="#496e2d"
        d="M32 64C45.2294 64 56.583 55.9718 61.4565 44.5218H2.54349C7.41711 55.9718 18.7706 64 32 64Z"
      />
      <path
        fill="#0052b4"
        d="M62.8976 23.6521H1.10238C0.385 26.3138 0 29.1116 0 32C0 34.8884 0.385 37.6863 1.10238 40.3479H62.8978C63.615 37.6863 64 34.8884 64 32C64 29.1116 63.615 26.3138 62.8976 23.6521Z"
      />
    </Component>
  ),
});

FlagGm.displayName = "Flag.Gm";
