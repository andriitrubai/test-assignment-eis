import { Typography } from "../../foundations";
import { ButtonSpinner } from "./button-spinner.part";
import type { ButtonContentProps } from "./button.types";

const labelSizes = { xs: "sm", sm: "sm", md: "base", lg: "xl" } as const satisfies Record<
  NonNullable<ButtonContentProps["size"]>,
  string
>;

export const ButtonContent = ({
  styles,
  size,
  iconOnly,
  iconLeft,
  iconRight,
  isPending = false,
  children,
}: ButtonContentProps) => {
  const scale = typeof size === "string" ? size : "md";
  const leading = iconOnly ? children : iconLeft;

  return (
    <>
      {isPending ? (
        <ButtonSpinner className={styles.spinner} />
      ) : (
        leading && <span className={styles.icon}>{leading}</span>
      )}
      {!iconOnly && (
        <Typography.Text component="span" size={labelSizes[scale]} weight="bold" lineClamp="1" className={styles.label}>
          {children}
        </Typography.Text>
      )}
      {!iconOnly && iconRight && <span className={styles.icon}>{iconRight}</span>}
    </>
  );
};
