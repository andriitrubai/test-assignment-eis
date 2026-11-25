export const reactAria = {
  hover: "&:is([data-hovered], [data-hover], :hover:where(:not([data-rac])))",
  focus: "&:is(:focus, [data-focus], [data-focused])",
  focusWithin: "&:is(:focus-within, [data-focus-within])",
  focusVisibleWithin: "&[data-focus-visible-within]",
  active: "&:is([data-active], [data-pressed], :active:where(:not([data-rac])))",
  readOnly: "&:is(:read-only, [data-read-only], [data-readonly], [aria-readonly=true])",
  pending: "&[data-pending]",
  entering: "&[data-entering]",
  exiting: "&[data-exiting]",
  dropTarget: "&[data-drop-target]",
  rangeStart: "&:is([data-range-start], [data-selection-start])",
  rangeEnd: "&:is([data-range-end], [data-selection-end])",
};
