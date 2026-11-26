import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Container } from "../../foundations";
import { Separator } from "../../primitives";
import type { FooterRootProps } from "./footer.types";

export const FooterRoot = createComponent<FooterRootProps>()({
  element: "footer",
  Render: (Component, { className, children, ...props }) => {
    const styles = footer();

    return (
      <Component className={cx(styles.root, className)} {...props}>
        <Container className={styles.container}>
          <Separator.Line />
          {children}
        </Container>
      </Component>
    );
  },
});

FooterRoot.displayName = "Footer.Root";
