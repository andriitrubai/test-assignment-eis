import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagTl = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M32 0C24.1654 0 16.9896 2.81712 11.4269 7.49175L45.913 32L11.4269 56.5083C16.9896 61.1829 24.1654 64 32 64C49.673 64 64 49.673 64 32C64 14.327 49.673 0 32 0Z"
      />
      <path
        fill="#000"
        d="M9.3725 9.3725C-3.12425 21.8692 -3.12425 42.1306 9.3725 54.6275C14.5366 49.4634 19.5033 44.4967 32 32L9.3725 9.3725Z"
      />
      <path
        fill="#f1f5f9"
        d="M8.87237 24.6694L13.7424 29.2784L19.6309 26.0704L16.7527 32.1266L21.6229 36.7357L14.9736 35.8697L12.0951 41.9259L10.8642 35.3344L4.215 34.4681L10.1032 31.2605L8.87237 24.6694Z"
      />
    </Component>
  ),
});

FlagTl.displayName = "Flag.Tl";
