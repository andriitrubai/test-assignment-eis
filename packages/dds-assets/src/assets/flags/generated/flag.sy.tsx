import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagSy = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#d80027" d="M32 0C18.2411 0 6.51175 8.684 1.99037 20.8696H62.0097C57.4882 8.684 45.7589 0 32 0Z" />
      <path fill="#000" d="M32 64C45.7589 64 57.4882 55.316 62.0096 43.1304H1.99037C6.51175 55.316 18.2411 64 32 64Z" />
      <path
        fill="#6da544"
        d="M19.1203 24.3479L20.8469 29.6619H26.4348L21.9141 32.9466L23.6409 38.2609L19.1203 34.9765L14.5996 38.2609L16.3264 32.9466L11.8058 29.6619H17.3936L19.1203 24.3479Z"
      />
      <path
        fill="#6da544"
        d="M44.8798 24.3479L46.6064 29.6619H52.1944L47.6736 32.9466L49.4004 38.2609L44.8798 34.9765L40.3591 38.2609L42.0859 32.9466L37.5653 29.6619H43.1531L44.8798 24.3479Z"
      />
    </Component>
  ),
});

FlagSy.displayName = "Flag.Sy";
