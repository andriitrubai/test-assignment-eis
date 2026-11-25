import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMm = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#6da544"
        d="M62.0096 43.1304C63.296 39.6639 64 35.9143 64 32C64 28.0858 63.296 24.3361 62.0096 20.8696L32 18.087L1.99038 20.8696C0.704125 24.3361 0 28.0858 0 32C0 35.9143 0.704125 39.6639 1.99038 43.1304L32 45.913L62.0096 43.1304Z"
      />
      <path
        fill="#ffda44"
        d="M62.0096 20.8696C57.4882 8.684 45.7589 0 32 0C18.2411 0 6.51173 8.684 1.99036 20.8696H62.0096Z"
      />
      <path
        fill="#d80027"
        d="M32 64C45.7589 64 57.4882 55.316 62.0096 43.1304H1.99036C6.51173 55.316 18.2411 64 32 64Z"
      />
      <path
        fill="#f1f5f9"
        d="M53.9436 27.0732H37.1803L32 11.1304L26.8198 27.0732H10.0564L23.6183 36.9265L18.438 52.8696L32 43.1304L45.562 52.8695L40.3819 36.9264L53.9436 27.0732Z"
      />
    </Component>
  ),
});

FlagMm.displayName = "Flag.Mm";
