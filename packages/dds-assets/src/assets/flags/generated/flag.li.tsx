import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLi = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M64 32C64 49.673 49.673 64 32 64C14.327 64 0 49.673 0 32C1.39125 32 32 27.8261 32 27.8261L64 32Z"
      />
      <path fill="#0052b4" d="M0 32C0 14.327 14.327 0 32 0C49.673 0 64 14.327 64 32" />
      <path
        fill="#ffda44"
        d="M23.6521 22.2609C23.6521 19.9558 21.7834 18.087 19.4782 18.087C18.4089 18.087 17.4342 18.4895 16.6956 19.1506V16.6956H18.0869V13.913H16.6956V12.5218H13.913V13.913H12.5217V16.6956H13.913V19.1506C13.1744 18.4895 12.1997 18.087 11.1304 18.087C8.82523 18.087 6.95648 19.9558 6.95648 22.2609C6.95648 23.4968 7.49411 24.6068 8.34773 25.3711V27.8261H22.2607V25.3711C23.1146 24.6068 23.6521 23.4968 23.6521 22.2609Z"
      />
    </Component>
  ),
});

FlagLi.displayName = "Flag.Li";
