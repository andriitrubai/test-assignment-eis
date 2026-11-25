import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCg = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M17.3463 60.4555L40.8544 40.8546L60.4554 17.3465C57.4079 11.4405 52.5757 6.60563 46.672 3.55426L23.1453 23.1456L3.55424 46.6721C6.60536 52.5759 11.4402 57.408 17.3463 60.4555Z"
      />
      <path
        fill="#d80027"
        d="M54.6283 54.6284C64.724 44.5325 66.6621 29.3704 60.4465 17.3272L17.3271 60.4466C29.3703 66.6621 44.5325 64.724 54.6283 54.6284Z"
      />
      <path
        fill="#6da544"
        d="M9.37163 9.37162C-0.724098 19.4674 -2.66209 34.6296 3.55327 46.6728L46.6728 3.55339C34.6296 -2.66223 19.4674 -0.723981 9.37163 9.37162Z"
      />
    </Component>
  ),
});

FlagCg.displayName = "Flag.Cg";
