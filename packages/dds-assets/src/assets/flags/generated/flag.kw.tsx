import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagKw = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M62.0096 43.1304C63.2959 39.6637 64 35.9142 64 32C64 28.0858 63.2959 24.3363 62.0096 20.8696L32 18.087L1.99038 20.8696C0.704125 24.3363 0 28.0858 0 32C0 35.9142 0.704125 39.6637 1.99038 43.1304L32 45.913L62.0096 43.1304Z"
      />
      <path
        fill="#d80027"
        d="M32 64C45.7588 64 57.4883 55.316 62.0095 43.1304H1.99025C6.51175 55.316 18.241 64 32 64Z"
      />
      <path fill="#6da544" d="M32 0C18.241 0 6.51175 8.684 1.99025 20.8696H62.0096C57.4883 8.684 45.7588 0 32 0Z" />
      <path
        fill="#000"
        d="M9.3725 9.3725C-3.12425 21.8693 -3.12425 42.1306 9.3725 54.6275C12.6344 51.3656 15.8181 48.1819 20.8695 43.1305V20.8696L9.3725 9.3725Z"
      />
    </Component>
  ),
});

FlagKw.displayName = "Flag.Kw";
