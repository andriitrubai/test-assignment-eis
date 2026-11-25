import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagAr = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#338af3" d="M32 0C19.3132 0 8.35123 7.38313 3.17523 18.087H60.8246C55.6487 7.38313 44.6866 0 32 0Z" />
      <path
        fill="#338af3"
        d="M32 64C44.6866 64 55.6487 56.6169 60.8247 45.913H3.17523C8.35123 56.6169 19.3132 64 32 64Z"
      />
      <path
        fill="#ffda44"
        d="M41.5644 32L37.6562 33.8384L39.7374 37.6232L35.4936 36.8114L34.9559 41.0984L32 37.9454L29.044 41.0984L28.5064 36.8114L24.2626 37.6231L26.3436 33.8382L22.4356 32L26.3437 30.1616L24.2626 26.3769L28.5062 27.1886L29.0441 22.9016L32 26.0546L34.956 22.9016L35.4936 27.1886L39.7375 26.3769L37.6564 30.1617L41.5644 32Z"
      />
    </Component>
  ),
});

FlagAr.displayName = "Flag.Ar";
