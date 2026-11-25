import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCh = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#f1f5f9"
        d="M48.6956 26.4349H37.5653V15.3044H26.4348V26.4349H15.3044V37.5653H26.4348V48.6956H37.5653V37.5653H48.6956V26.4349Z"
      />
    </Component>
  ),
});

FlagCh.displayName = "Flag.Ch";
