import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBackSpace = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M20.4013 19.673C20.9658 19.3854 21.4247 18.9265 21.7123 18.362C22.0393 17.7202 22.0393 16.8802 22.0393 15.2V8.8C22.0393 7.11984 22.0393 6.27976 21.7123 5.63803C21.4247 5.07354 20.9658 4.6146 20.4013 4.32698C19.7595 4 18.9195 4 17.2393 4H9.63931C9.05264 4 8.75931 4 8.49008 4.07689C8.25162 4.14499 8.02791 4.25685 7.83036 4.40675C7.6073 4.576 7.43131 4.81067 7.07931 5.28L2.75931 11.04C2.50111 11.3843 2.37202 11.5564 2.32225 11.7454C2.27832 11.9123 2.27832 12.0877 2.32225 12.2546C2.37202 12.4436 2.50111 12.6157 2.75931 12.96L7.07931 18.72C7.43131 19.1893 7.6073 19.424 7.83036 19.5932C8.02791 19.7432 8.25162 19.855 8.49008 19.9231C8.75931 20 9.05264 20 9.63931 20H17.1643"
      />
    </Component>
  ),
});

IconBackSpace.displayName = "Icon.BackSpace";
