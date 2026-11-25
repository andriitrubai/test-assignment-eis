import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagPa = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#0052b4" d="M0 32C0 49.673 14.327 64 32 64C32 51.8306 32 32 32 32C32 32 11.1304 32 0 32Z" />
      <path fill="#d80027" d="M32 0C49.673 0 64 14.327 64 32C51.8306 32 32 32 32 32C32 32 32 11.1304 32 0Z" />
      <path
        fill="#0052b4"
        d="M19.0486 11.1304L21.1207 17.5076H27.8261L22.4014 21.4489L24.4734 27.8261L19.0486 23.8847L13.6239 27.8261L15.6959 21.4489L10.2711 17.5076H16.9765L19.0486 11.1304Z"
      />
      <path
        fill="#d80027"
        d="M44.9514 36.1739L47.0235 42.5511H53.7289L48.304 46.4924L50.3761 52.8696L44.9514 48.9283L39.5266 52.8696L41.5986 46.4924L36.1739 42.5511H42.8793L44.9514 36.1739Z"
      />
    </Component>
  ),
});

FlagPa.displayName = "Flag.Pa";
