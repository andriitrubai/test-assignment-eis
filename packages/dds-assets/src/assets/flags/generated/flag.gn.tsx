import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagGn = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M43.1308 1.9905C39.664 0.704125 35.9144 0 32 0C28.0859 0 24.3364 0.704125 20.8699 1.99025L19.4785 32L20.8698 62.0098C24.3364 63.296 28.0859 64 32 64C35.9145 64 39.664 63.296 43.1308 62.0095L44.522 32L43.1308 1.9905Z"
      />
      <path fill="#d80027" d="M0 32C0 45.7588 8.684 57.4883 20.8696 62.0095V1.99026C8.684 6.51177 0 18.241 0 32Z" />
      <path
        fill="#6da544"
        d="M64 32C64 18.241 55.316 6.51177 43.1304 1.99026V62.0096C55.316 57.4883 64 45.7588 64 32Z"
      />
    </Component>
  ),
});

FlagGn.displayName = "Flag.Gn";
