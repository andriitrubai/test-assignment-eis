import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconDiamond = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M21.5 9.5L12.6141 20.2625C12.4031 20.5158 12.2975 20.6424 12.1712 20.6886C12.0603 20.7291 11.9387 20.7291 11.8279 20.6886C11.7015 20.6424 11.596 20.5158 11.385 20.2625L2.42633 9.51215C2.2745 9.32995 2.19858 9.23885 2.16957 9.13716C2.144 9.04751 2.144 8.95249 2.16957 8.86283C2.19858 8.76114 2.2745 8.67004 2.42633 8.48785L6.75966 3.28785C6.84783 3.18204 6.89192 3.12914 6.94596 3.09111C6.99385 3.05741 7.04728 3.03238 7.10382 3.01717C7.16764 3 7.2365 3 7.37424 3H16.6248C16.7626 3 16.8314 3 16.8953 3.01717C16.9518 3.03238 17.0052 3.05741 17.0531 3.09111C17.1072 3.12914 17.1512 3.18204 17.2394 3.28785L20 6.5M2.49954 9H18M9.99954 3L8.99954 6M13.9995 3L14.9995 6M8.99954 11.875L11.9995 20.5L14.8966 12.171"
      />
    </Component>
  ),
});

IconDiamond.displayName = "Icon.Diamond";
