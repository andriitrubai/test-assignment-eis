import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBoulder = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M19.9656 5.87349C19.3529 5.27935 18.6255 4.80808 17.825 4.48662C17.0244 4.16516 16.1664 3.9998 15.2999 4H9.8004C8.04997 4.00016 6.37116 4.67399 5.1327 5.87349L2.93411 8.00734C1.69616 9.2078 1.00048 10.8358 1 12.5335V13.5984C1 15.2959 1.69527 16.9239 2.93291 18.1243C4.17056 19.3248 5.84924 19.9995 7.5998 20H16.4002C18.1508 19.9995 19.8294 19.3248 21.0671 18.1243C22.3047 16.9239 23 15.2959 23 13.5984V11.4665C22.9987 10.6254 22.8265 9.79273 22.4933 9.01612C22.16 8.23951 21.6723 7.53418 21.0578 6.94041L19.9656 5.87349Z"
      />
    </Component>
  ),
});

IconBoulder.displayName = "Icon.Boulder";
