import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagTg = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#496e2d" d="M32 0C31.9768 0.00025 30.6088 12.8 30.6088 12.8H57.6015C51.7634 5.02788 42.469 0 32 0Z" />
      <path fill="#496e2d" d="M32 64C42.469 64 51.7634 58.9721 57.6014 51.2H6.39862C12.2366 58.9721 21.531 64 32 64Z" />
      <path
        fill="#496e2d"
        d="M63.3593 25.6H30.6088L32 38.4H63.3593C63.7793 36.3321 64 34.1919 64 32C64 29.8081 63.779 27.6679 63.3593 25.6Z"
      />
      <path
        fill="#d80027"
        d="M32 38.4C32 31.7218 32 7.513 32 0C14.327 0 0 14.327 0 32C0 34.1919 0.221 36.3321 0.64075 38.4H32Z"
      />
      <path
        fill="#f1f5f9"
        d="M17.6571 15.3044L19.7291 21.6813H26.4348L21.0101 25.6229L23.0819 32L17.6571 28.0588L12.2324 32L14.3045 25.6229L8.87988 21.6813H15.5853L17.6571 15.3044Z"
      />
    </Component>
  ),
});

FlagTg.displayName = "Flag.Tg";
