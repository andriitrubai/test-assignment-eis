import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagBh = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M32 0C25.578 0 19.599 1.89313 14.5875 5.14975L22.8174 10.6659L12.5217 15.9991L22.8174 21.3324L12.5217 26.6656L22.8174 31.9982L12.5217 37.3314L22.8174 42.6645L12.5217 47.9982L22.8174 53.3315L14.5865 58.8494C19.5982 62.1066 25.5776 64 32 64C49.673 64 64 49.673 64 32C64 14.327 49.673 0 32 0Z"
      />
    </Component>
  ),
});

FlagBh.displayName = "Flag.Bh";
