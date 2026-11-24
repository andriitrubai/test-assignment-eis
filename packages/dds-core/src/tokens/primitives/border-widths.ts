import { defineTokens } from "@pandacss/dev";

export const borderWidths = defineTokens.borderWidths({
  0: { value: "0px" },
  1: { value: "1px", description: "separator" },
  2: { value: "2px" },
  4: { value: "4px" },
  6: { value: "6px" },
  8: { value: "8px" },
  icon: {
    12: { value: "1px" },
    14: { value: "1.17px" },
    16: { value: "1.33px" },
    18: { value: "1.5px" },
    20: { value: "1.67px" },
    22: { value: "1.83px" },
    24: { value: "2px" },
    26: { value: "2.17px" },
    28: { value: "2.33px" },
    32: { value: "2.67px" },
    38: { value: "3.17px" },
    40: { value: "3.33px" },
  },
});
