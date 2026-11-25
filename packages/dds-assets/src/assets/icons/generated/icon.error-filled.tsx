import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconErrorFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M13.8028 2.02439C13.0015 0.65854 10.9985 0.658538 10.1972 2.02439L0.281996 18.9268C-0.519236 20.2927 0.482301 22 2.08476 22H21.9152C23.5177 22 24.5192 20.2927 23.718 18.9268L13.8028 2.02439ZM13 9C13 8.44772 12.5523 8 12 8C11.4477 8 11 8.44772 11 9L11 13C11 13.5523 11.4477 14 12 14C12.5523 14 13 13.5523 13 13L13 9ZM12 16.3312C11.4477 16.3312 11 16.7789 11 17.3312C11 17.8835 11.4477 18.3312 12 18.3312H12.0117C12.564 18.3312 13.0117 17.8835 13.0117 17.3312C13.0117 16.7789 12.564 16.3312 12.0117 16.3312H12Z"
        clipRule="evenodd"
      />
    </Component>
  ),
});

IconErrorFilled.displayName = "Icon.ErrorFilled";
