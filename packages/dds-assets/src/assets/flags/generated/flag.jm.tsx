import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagJm = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#6da544"
        d="M51.482 6.615C46.0861 2.46737 39.3318 0 32 0C24.6683 0 17.9138 2.4675 12.5179 6.615L32 26.097L51.482 6.615Z"
      />
      <path
        fill="#000"
        d="M6.61487 12.518C2.4675 17.9139 0 24.6682 0 32C0 39.3317 2.4675 46.0862 6.615 51.4822L26.0971 32L6.61487 12.518Z"
      />
      <path
        fill="#6da544"
        d="M12.5179 57.385C17.9139 61.5326 24.6683 64 32 64C39.3318 64 46.0861 61.5325 51.4821 57.385L32 37.903L12.5179 57.385Z"
      />
      <path
        fill="#000"
        d="M57.385 51.482C61.5326 46.0861 64 39.3317 64 32C64 24.6682 61.5326 17.9139 57.385 12.518L37.903 32L57.385 51.482Z"
      />
    </Component>
  ),
});

FlagJm.displayName = "Flag.Jm";
