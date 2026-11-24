import { css } from "../../../styled-system/css";

export const tableStyle = css({
  width: "full",
  borderCollapse: "collapse",
  fontSize: "sm",
  color: "gray.900",
  "& th, & td": {
    paddingBlock: "2",
    paddingInline: "3",
    borderBottomWidth: "1px",
    borderColor: "gray.200",
    textAlign: "start",
    verticalAlign: "top",
  },
  "& thead th": {
    fontSize: "xs",
    fontWeight: "semibold",
    color: "gray.600",
    textTransform: "uppercase",
    letterSpacing: "wide",
    borderBottomWidth: "2px",
  },
});

export const tableWrapperStyle = css({ overflowX: "auto", marginBlock: "4" });

export const codeStyle = css({ fontFamily: "mono", fontSize: "xs", wordBreak: "break-word" });

export const mutedStyle = css({ color: "gray.600" });

export const nameStyle = css({ fontWeight: "semibold", fontFamily: "mono", fontSize: "xs" });
