import { defineTokens } from "@pandacss/dev";

export const gradients = defineTokens.gradients({
  vertical: {
    value: {
      type: "linear" as const,
      placement: "to bottom",
      stops: [
        { color: "{colors.grey.900}", position: 0 },
        { color: "rgba(15, 23, 42, 0)", position: 100 },
      ],
    },
  },
});
