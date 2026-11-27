import { Fragment } from "react";
import { Container, Separator, Typography } from "@eis/dds-ui";

import { blockHeroWithNumbersViewStyles as styles } from "./block-hero-with-numbers.view.styles";

import type { BlockHeroWithNumbersData } from "../block-hero-with-numbers.schema";

type BlockHeroWithNumbersNumbersViewProps = Pick<BlockHeroWithNumbersData, "items">;

export const BlockHeroWithNumbersNumbersView = ({ items }: BlockHeroWithNumbersNumbersViewProps) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className={styles.numbers}>
      <Container>
        <ul className={styles.facts}>
          {items.map((item, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <li aria-hidden="true" className={styles.separatorHorizontal}>
                  <Separator.Line orientation="horizontal" variant="solid" />
                </li>
              )}
              {index > 0 && (
                <li aria-hidden="true" className={styles.separatorVertical}>
                  <Separator.Line orientation="vertical" variant="solid" />
                </li>
              )}
              <li className={styles.fact}>
                <p className={styles.value}>{item.title}</p>
                <Typography.Text size="base" color="main">
                  {item.description}
                </Typography.Text>
              </li>
            </Fragment>
          ))}
        </ul>
      </Container>
    </section>
  );
};
