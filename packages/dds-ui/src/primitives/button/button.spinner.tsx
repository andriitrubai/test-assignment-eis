import { createSVGComponent } from "@eis/dds-utils";

export const ButtonSpinner = createSVGComponent()({
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" {...props}>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
    </Component>
  ),
});

ButtonSpinner.displayName = "Button.Spinner";
