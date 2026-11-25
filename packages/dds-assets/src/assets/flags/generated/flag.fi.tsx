import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagFi = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#0052b4"
        d="M63.7291 27.8261H25.0436L25.0435 0.76062C22.0863 1.41637 19.2826 2.47925 16.6956 3.89087V27.8259V27.826H0.270875C0.09275 29.1924 0 30.5854 0 32C0 33.4146 0.09275 34.8076 0.270875 36.1739H16.6955H16.6956V60.109C19.2826 61.5205 22.0863 62.5836 25.0435 63.2392V36.1742V36.174H63.7291C63.907 34.8076 64 33.4146 64 32C64 30.5854 63.907 29.1924 63.7291 27.8261Z"
      />
    </Component>
  ),
});

FlagFi.displayName = "Flag.Fi";
