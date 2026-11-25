import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconWifiOff = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15.4252 10C16.7935 10.4263 18.0757 11.1191 19.1933 12.05M22.6932 8.49997C19.7708 5.92394 16.0089 4.50262 12.1132 4.50262C11.5082 4.50262 10.9064 4.5369 10.3105 4.60447M8.64307 15.61C9.65827 14.8888 10.8727 14.5013 12.1181 14.5013C13.3634 14.5013 14.5779 14.8888 15.5931 15.61M12.1133 19.5H12.1233M1.30664 8.70076C2.64025 7.47869 4.18167 6.47975 5.87179 5.76306M4.84521 12.243C6.24262 11.012 7.955 10.1302 9.84593 9.73393M15.8116 15.7751C14.7925 14.9763 13.5085 14.5 12.1132 14.5C10.6968 14.5 9.39501 14.9908 8.36865 15.8116M3.11328 3L21.1133 21"
      />
    </Component>
  ),
});

IconWifiOff.displayName = "Icon.WifiOff";
