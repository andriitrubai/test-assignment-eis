import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagSe = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#0052b4"
        d="M25.0436 27.8261H63.7291C61.6837 12.1252 48.2584 0 32 0C29.6107 0 27.2834 0.264125 25.0435 0.760625L25.0436 27.8261Z"
      />
      <path
        fill="#0052b4"
        d="M16.6956 27.826V3.89087C7.90887 8.68512 1.61875 17.479 0.270874 27.8261L16.6956 27.826Z"
      />
      <path
        fill="#0052b4"
        d="M16.6955 36.1739H0.270874C1.61875 46.521 7.90887 55.3149 16.6956 60.109L16.6955 36.1739Z"
      />
      <path
        fill="#0052b4"
        d="M25.0435 36.174V63.2394C27.2834 63.7359 29.6107 64 32 64C48.2584 64 61.6837 51.8748 63.7291 36.1739H25.0435V36.174Z"
      />
    </Component>
  ),
});

FlagSe.displayName = "Flag.Se";
