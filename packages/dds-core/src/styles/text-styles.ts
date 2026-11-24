import { defineTextStyles } from "@pandacss/dev";

export const textStyles = defineTextStyles({
  display: {
    max: {
      value: {
        fontFamily: "display-max",
        fontWeight: "display-max",
        fontSize: "display-max",
        lineHeight: "display-max",
        letterSpacing: "display-max",
      },
    },
    md: {
      value: {
        fontFamily: "display-md",
        fontWeight: "display-md",
        fontSize: "display-md",
        lineHeight: "display-md",
        letterSpacing: "display-md",
      },
    },
    sm: {
      value: {
        fontFamily: "display-md",
        fontWeight: "normal",
        fontSize: "display-sm",
        lineHeight: "display-sm",
        letterSpacing: "0px",
      },
    },
  },
  heading: {
    max: {
      value: {
        fontFamily: "heading-max",
        fontWeight: "heading-max",
        fontSize: "heading-max",
        lineHeight: "heading-max",
        letterSpacing: "heading-max",
      },
    },
    xxl: {
      value: {
        fontFamily: "heading-xxl",
        fontWeight: "heading-xxl",
        fontSize: "heading-xxl",
        lineHeight: "heading-xxl",
        letterSpacing: "heading-xxl",
      },
    },
    xl: {
      value: {
        fontFamily: "heading-xl",
        fontWeight: "normal",
        fontSize: "heading-xl",
        lineHeight: "heading-xl",
        letterSpacing: "heading-xl",
      },
    },
    lg: {
      value: {
        fontFamily: "heading-md",
        fontWeight: "heading-md",
        fontSize: "heading-lg",
        lineHeight: "heading-lg",
        letterSpacing: "heading-md",
      },
    },
    md: {
      value: {
        fontFamily: "heading-md",
        fontWeight: "heading-md",
        fontSize: "heading-md",
        lineHeight: "heading-md",
        letterSpacing: "heading-md",
      },
    },
    sm: {
      value: {
        fontFamily: "heading-sm",
        fontWeight: "heading-sm",
        fontSize: "heading-sm",
        lineHeight: "heading-sm",
        letterSpacing: "heading-sm",
      },
    },
    xs: {
      value: {
        fontFamily: "heading-sm",
        fontWeight: "heading-sm",
        fontSize: "xl",
        lineHeight: "xl",
        letterSpacing: "heading-sm",
      },
    },
    xxs: {
      value: {
        fontFamily: "heading-sm",
        fontWeight: "heading-sm",
        fontSize: "lg",
        lineHeight: "lg",
        letterSpacing: "heading-sm",
      },
    },
  },
  text: {
    "2xl": {
      DEFAULT: {
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "3xl", lineHeight: "3xl", letterSpacing: "0" },
      },
      bold: {
        value: { fontFamily: "sans", fontWeight: "bold", fontSize: "3xl", lineHeight: "3xl", letterSpacing: "0" },
      },
      "bold-underline": {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "3xl",
          lineHeight: "3xl",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      italic: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "3xl",
          lineHeight: "3xl",
          letterSpacing: "0",
        },
      },
      underline: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "3xl",
          lineHeight: "3xl",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
    },
    xl: {
      DEFAULT: {
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "xl", lineHeight: "xl", letterSpacing: "0" },
      },
      bold: {
        value: { fontFamily: "sans", fontWeight: "bold", fontSize: "xl", lineHeight: "xl", letterSpacing: "0" },
      },
      "bold-underline": {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "xl",
          lineHeight: "xl",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      italic: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "xl",
          lineHeight: "xl",
          letterSpacing: "0",
        },
      },
      underline: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "xl",
          lineHeight: "xl",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
    },
    lg: {
      DEFAULT: {
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "lg", lineHeight: "lg", letterSpacing: "0" },
      },
      bold: {
        value: { fontFamily: "sans", fontWeight: "bold", fontSize: "lg", lineHeight: "lg", letterSpacing: "0" },
      },
      "bold-underline": {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "lg",
          lineHeight: "lg",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      italic: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontStyle: "italic",
          fontSize: "lg",
          lineHeight: "lg",
          letterSpacing: "0",
        },
      },
      underline: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "lg",
          lineHeight: "lg",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
    },
    base: {
      DEFAULT: {
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "base", lineHeight: "base", letterSpacing: "0" },
      },
      bold: {
        value: { fontFamily: "sans", fontWeight: "bold", fontSize: "base", lineHeight: "base", letterSpacing: "0" },
      },
      "bold-underline": {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "base",
          lineHeight: "base",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      italic: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontStyle: "italic",
          fontSize: "base",
          lineHeight: "base",
          letterSpacing: "0",
        },
      },
      underline: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "base",
          lineHeight: "base",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
    },
    sm: {
      DEFAULT: {
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "sm", lineHeight: "sm", letterSpacing: "0" },
      },
      bold: {
        value: { fontFamily: "sans", fontWeight: "bold", fontSize: "sm", lineHeight: "sm", letterSpacing: "0" },
      },
      "bold-underline": {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "sm",
          lineHeight: "sm",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      italic: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontStyle: "italic",
          fontSize: "sm",
          lineHeight: "sm",
          letterSpacing: "0",
        },
      },
      underline: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "sm",
          lineHeight: "sm",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      uppercase: {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "sm",
          lineHeight: "sm",
          letterSpacing: "0.2px",
          textTransform: "uppercase",
        },
      },
    },
    xs: {
      DEFAULT: {
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "xs", lineHeight: "xs", letterSpacing: "0" },
      },
      bold: {
        value: { fontFamily: "sans", fontWeight: "bold", fontSize: "xs", lineHeight: "xs", letterSpacing: "0" },
      },
      "bold-underline": {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "xs",
          lineHeight: "xs",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      italic: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "xs",
          lineHeight: "xs",
          letterSpacing: "0",
        },
      },
      underline: {
        value: {
          fontFamily: "sans",
          fontWeight: "normal",
          fontSize: "xs",
          lineHeight: "xs",
          letterSpacing: "0",
          textDecoration: "underline",
        },
      },
      uppercase: {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "xs",
          lineHeight: "xs",
          letterSpacing: "0.005em",
          textTransform: "uppercase",
        },
      },
      "kbd-symbols": {
        description:
          "Used only in Kbd component in order to show keyboard symbols properly. Aino does not support all symbols.",
        value: {
          fontFamily: "keyboard-symbols",
          fontWeight: "normal",
          fontSize: "xs",
          lineHeight: "xs",
          letterSpacing: "0",
        },
      },
    },
    xxs: {
      DEFAULT: {
        description: "Avoid. DS only",
        value: { fontFamily: "sans", fontWeight: "normal", fontSize: "xxs", lineHeight: "xxs", letterSpacing: "0" },
      },
      uppercase: {
        value: {
          fontFamily: "sans",
          fontWeight: "bold",
          fontSize: "xxs",
          lineHeight: "xxs",
          letterSpacing: "0.01em",
          textTransform: "uppercase",
        },
      },
    },
  },
});
