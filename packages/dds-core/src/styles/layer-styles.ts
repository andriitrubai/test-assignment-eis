import { defineLayerStyles } from "@pandacss/dev";

export const layerStyles = defineLayerStyles({
  "blur-ui": {
    image: { value: { backdropFilter: "blur({blurs.sm})" } },
    glass: { value: { backdropFilter: "blur({blurs.md})" } },
  },
  "blur-bg": {
    sm: { value: { filter: "blur({blurs.md})" } },
    md: { value: { filter: "blur({blurs.lg})" } },
    lg: { value: { filter: "blur({blurs.xl})" } },
  },
});
