import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMw = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M0 32C0 35.9142 0.704125 39.6637 1.99038 43.1304L32 44.5217L62.0096 43.1305C63.296 39.6637 64 35.9142 64 32C64 28.0857 63.296 24.3362 62.0096 20.8696L32 19.4782L1.99038 20.8695C0.704125 24.3362 0 28.0857 0 32Z"
      />
      <path fill="#000" d="M32 0C18.2411 0 6.51175 8.684 1.99037 20.8696H62.0097C57.4882 8.684 45.7589 0 32 0Z" />
      <path
        fill="#496e2d"
        d="M62.0096 43.1304H1.99037C6.51175 55.3159 18.2411 64 32 64C45.7589 64 57.4882 55.3159 62.0096 43.1304Z"
      />
      <path
        fill="#d80027"
        d="M41.5644 15.3044L37.6564 13.4661L39.7375 9.68125L35.4937 10.4931L34.956 6.20587L32 9.359L29.0441 6.20587L28.5062 10.4931L24.2626 9.68125L26.3437 13.4661L22.4356 15.3044H41.5644Z"
      />
    </Component>
  ),
});

FlagMw.displayName = "Flag.Mw";
